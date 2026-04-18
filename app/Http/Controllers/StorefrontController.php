<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Inertia\Inertia;
use Inertia\Response;

class StorefrontController extends Controller
{
    public function __invoke(): Response
    {
        $categories = Category::query()
            ->withCount(['products' => fn ($query) => $query->where('is_active', true)])
            ->orderByDesc('is_featured')
            ->orderBy('name')
            ->take(6)
            ->get()
            ->map(fn (Category $category) => [
                'id' => $category->id,
                'name' => $category->name,
                'slug' => $category->slug,
                'icon' => $category->icon,
                'tagline' => $category->tagline,
                'product_count' => $category->products_count,
                'image' => $category->image_src,
            ]);

        $featuredProducts = Product::query()
            ->with('category')
            ->where('is_active', true)
            ->where('is_featured', true)
            ->latest()
            ->take(4)
            ->get()
            ->map(fn (Product $product) => [
                'id' => $product->id,
                'name' => $product->name,
                'slug' => $product->slug,
                'brand' => $product->brand,
                'price' => $product->price,
                'stock_quantity' => $product->stock_quantity,
                'short_description' => $product->short_description,
                'category' => $product->category?->name,
                'image' => $product->image_src,
            ]);

        return Inertia::render('Welcome', [
            'hero' => [
                'title' => 'Premium Auto Parts for Every Vehicle',
                'description' => 'Discover high-quality engine parts, brake kits, filters, suspension upgrades, and electrical essentials for your ride.',
            ],
            'categories' => $categories,
            'featuredProducts' => $featuredProducts,
            'stats' => [
                ['label' => 'Fast Shipping', 'description' => 'Orders before 3 PM dispatch the same day.'],
                ['label' => 'Quality Guarantee', 'description' => 'Trusted parts sourced from premium manufacturers.'],
                ['label' => 'Expert Support', 'description' => 'Get help matching parts for your vehicle.'],
            ],
        ]);
    }
}
