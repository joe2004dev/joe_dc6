<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(Request $request): Response
    {
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
            'category' => ['nullable', 'string', 'exists:categories,slug'],
            'sort' => ['nullable', 'in:featured,price_asc,price_desc,newest'],
        ]);

        $products = Product::query()
            ->with('category')
            ->where('is_active', true)
            ->when($filters['search'] ?? null, function (Builder $query, string $search): void {
                $query->where(function (Builder $nested) use ($search): void {
                    $nested->where('name', 'like', "%{$search}%")
                        ->orWhere('brand', 'like', "%{$search}%")
                        ->orWhere('sku', 'like', "%{$search}%");
                });
            })
            ->when($filters['category'] ?? null, fn (Builder $query, string $category) => $query->whereHas('category', fn (Builder $categoryQuery) => $categoryQuery->where('slug', $category)))
            ->when(($filters['sort'] ?? 'featured') === 'price_asc', fn (Builder $query) => $query->orderBy('price'))
            ->when(($filters['sort'] ?? 'featured') === 'price_desc', fn (Builder $query) => $query->orderByDesc('price'))
            ->when(($filters['sort'] ?? 'featured') === 'newest', fn (Builder $query) => $query->latest())
            ->when(($filters['sort'] ?? 'featured') === 'featured', fn (Builder $query) => $query->orderByDesc('is_featured')->latest())
            ->paginate(8)
            ->withQueryString()
            ->through(fn (Product $product) => [
                'id' => $product->id,
                'name' => $product->name,
                'slug' => $product->slug,
                'sku' => $product->sku,
                'brand' => $product->brand,
                'price' => $product->price,
                'stock_quantity' => $product->stock_quantity,
                'short_description' => $product->short_description,
                'category' => $product->category?->name,
                'category_slug' => $product->category?->slug,
                'image' => $product->image_src,
            ]);

        $categories = Category::query()
            ->orderBy('name')
            ->get(['id', 'name', 'slug']);

        return Inertia::render('Products/Index', [
            'products' => $products,
            'categories' => $categories,
            'filters' => [
                'search' => $filters['search'] ?? '',
                'category' => $filters['category'] ?? '',
                'sort' => $filters['sort'] ?? 'featured',
            ],
        ]);
    }

    public function show(Product $product): Response
    {
        abort_unless($product->is_active, 404);

        $product->load('category');

        $relatedProducts = Product::query()
            ->with('category')
            ->where('category_id', $product->category_id)
            ->where('id', '!=', $product->id)
            ->where('is_active', true)
            ->take(4)
            ->get()
            ->map(fn (Product $related) => [
                'id' => $related->id,
                'name' => $related->name,
                'slug' => $related->slug,
                'price' => $related->price,
                'image' => $related->image_src,
                'category' => $related->category?->name,
            ]);

        return Inertia::render('Products/Show', [
            'product' => [
                'id' => $product->id,
                'name' => $product->name,
                'slug' => $product->slug,
                'sku' => $product->sku,
                'brand' => $product->brand,
                'price' => $product->price,
                'description' => $product->description,
                'short_description' => $product->short_description,
                'stock_quantity' => $product->stock_quantity,
                'is_active' => $product->is_active,
                'image' => $product->image_src,
                'category' => $product->category?->name,
                'category_slug' => $product->category?->slug,
            ],
            'relatedProducts' => $relatedProducts,
        ]);
    }
}
