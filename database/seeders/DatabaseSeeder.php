<?php

namespace Database\Seeders;

use App\Models\Address;
use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::factory()->create([
            'name' => 'MotoParts Admin',
            'email' => 'admin@gmail.com',
            'phone' => '09171234567',
            'role' => 'admin',
        ]);

        $customer = User::factory()->create([
            'name' => 'Juan Dela Cruz',
            'email' => 'customer@gmail.com',
            'phone' => '09179998888',
            'role' => 'customer',
        ]);

        User::factory()->create([
            'name' => 'Operations Staff',
            'email' => 'staff@gmail.com',
            'phone' => '09175556666',
            'role' => 'staff',
        ]);

        $categories = collect([
            ['name' => 'Engine Parts', 'icon' => 'Cog', 'tagline' => 'Pistons, filters, gaskets, and more', 'image_url' => 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=80'],
            ['name' => 'Brake System', 'icon' => 'Disc', 'tagline' => 'Pads, rotors, calipers, and fluid', 'image_url' => 'https://images.unsplash.com/photo-1613214149922-f1809c99b414?auto=format&fit=crop&w=900&q=80'],
            ['name' => 'Suspension', 'icon' => 'Zap', 'tagline' => 'Shocks, struts, and performance kits', 'image_url' => 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80'],
            ['name' => 'Electrical', 'icon' => 'Bolt', 'tagline' => 'Batteries, bulbs, and wiring', 'image_url' => 'https://images.unsplash.com/photo-1517142089942-ba376ce32a2e?auto=format&fit=crop&w=900&q=80'],
            ['name' => 'Tools', 'icon' => 'Wrench', 'tagline' => 'Workshop essentials and diagnostics', 'image_url' => 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=80'],
            ['name' => 'Fluids & Oils', 'icon' => 'Droplet', 'tagline' => 'Performance oils and maintenance fluids', 'image_url' => 'https://images.unsplash.com/photo-1607861716497-e65ab29fc7ac?auto=format&fit=crop&w=900&q=80'],
        ])->mapWithKeys(function (array $category, int $index) {
            $record = Category::query()->create([
                'name' => $category['name'],
                'slug' => Str::slug($category['name']),
                'icon' => $category['icon'],
                'tagline' => $category['tagline'],
                'description' => $category['tagline'],
                'image_url' => $category['image_url'],
                'is_featured' => $index < 4,
            ]);

            return [$record->slug => $record];
        });

        $products = collect([
            ['category' => 'engine-parts', 'name' => 'Performance Air Filter', 'sku' => 'MP-ENG-001', 'brand' => 'MotoCore', 'price' => 49.99, 'stock' => 18, 'featured' => true, 'image' => 'https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?auto=format&fit=crop&w=900&q=80'],
            ['category' => 'engine-parts', 'name' => 'Platinum Spark Plug Set', 'sku' => 'MP-ENG-002', 'brand' => 'Ignita', 'price' => 59.50, 'stock' => 32, 'featured' => true, 'image' => 'https://images.unsplash.com/photo-1613214150384-1f9b4cd8b5cb?auto=format&fit=crop&w=900&q=80'],
            ['category' => 'brake-system', 'name' => 'Premium Brake Pads Set', 'sku' => 'MP-BRK-001', 'brand' => 'SureStop', 'price' => 89.99, 'stock' => 14, 'featured' => true, 'image' => 'https://images.unsplash.com/photo-1615906655593-ad0386982a0f?auto=format&fit=crop&w=900&q=80'],
            ['category' => 'brake-system', 'name' => 'Vented Brake Rotor Pair', 'sku' => 'MP-BRK-002', 'brand' => 'RoadGrip', 'price' => 129.99, 'stock' => 10, 'featured' => false, 'image' => 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=900&q=80'],
            ['category' => 'suspension', 'name' => 'Performance Shock Absorber', 'sku' => 'MP-SUS-001', 'brand' => 'RideMax', 'price' => 159.99, 'stock' => 9, 'featured' => true, 'image' => 'https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=900&q=80'],
            ['category' => 'suspension', 'name' => 'Sport Lowering Spring Kit', 'sku' => 'MP-SUS-002', 'brand' => 'RideMax', 'price' => 184.99, 'stock' => 7, 'featured' => false, 'image' => 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80'],
            ['category' => 'electrical', 'name' => 'Car Battery 12V', 'sku' => 'MP-ELC-001', 'brand' => 'VoltDrive', 'price' => 129.99, 'stock' => 11, 'featured' => true, 'image' => 'https://images.unsplash.com/photo-1609592806596-b43c8d6b7fa3?auto=format&fit=crop&w=900&q=80'],
            ['category' => 'electrical', 'name' => 'LED Headlight Assembly', 'sku' => 'MP-ELC-002', 'brand' => 'BrightLane', 'price' => 239.99, 'stock' => 5, 'featured' => true, 'image' => 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=900&q=80'],
            ['category' => 'tools', 'name' => 'Torque Wrench Kit', 'sku' => 'MP-TOL-001', 'brand' => 'PitLine', 'price' => 74.99, 'stock' => 20, 'featured' => false, 'image' => 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=80'],
            ['category' => 'tools', 'name' => 'OBD-II Scanner', 'sku' => 'MP-TOL-002', 'brand' => 'PitLine', 'price' => 119.99, 'stock' => 8, 'featured' => false, 'image' => 'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=900&q=80'],
            ['category' => 'fluids-oils', 'name' => 'Synthetic Engine Oil 5W-30', 'sku' => 'MP-FLD-001', 'brand' => 'MotoLube', 'price' => 39.99, 'stock' => 25, 'featured' => false, 'image' => 'https://images.unsplash.com/photo-1517142089942-ba376ce32a2e?auto=format&fit=crop&w=900&q=80'],
            ['category' => 'fluids-oils', 'name' => 'Brake Fluid DOT4', 'sku' => 'MP-FLD-002', 'brand' => 'MotoLube', 'price' => 19.99, 'stock' => 30, 'featured' => false, 'image' => 'https://images.unsplash.com/photo-1607861716497-e65ab29fc7ac?auto=format&fit=crop&w=900&q=80'],
        ])->map(function (array $product) use ($categories) {
            return Product::query()->create([
                'category_id' => $categories[$product['category']]->id,
                'name' => $product['name'],
                'slug' => Str::slug($product['name']),
                'sku' => $product['sku'],
                'brand' => $product['brand'],
                'short_description' => "High-performance {$product['name']} for reliable vehicle maintenance.",
                'description' => "{$product['name']} is built for MotoParts customers who want dependable fit, consistent performance, and workshop-ready quality.",
                'price' => $product['price'],
                'stock_quantity' => $product['stock'],
                'low_stock_threshold' => 6,
                'image_url' => $product['image'],
                'is_featured' => $product['featured'],
                'is_active' => true,
            ]);
        });

        $address = Address::query()->create([
            'user_id' => $customer->id,
            'label' => 'Home',
            'recipient_name' => $customer->name,
            'phone' => $customer->phone,
            'address_line_1' => '123 Auto Street',
            'address_line_2' => 'Barangay Moto',
            'city' => 'Quezon City',
            'province' => 'Metro Manila',
            'postal_code' => '1100',
            'is_default' => true,
        ]);

        $seedOrders = [
            ['status' => 'completed', 'payment_method' => 'cash_on_delivery', 'items' => [['MP-BRK-001', 1], ['MP-ENG-001', 1]]],
            ['status' => 'shipped', 'payment_method' => 'bank_transfer', 'items' => [['MP-ELC-001', 1]]],
            ['status' => 'paid', 'payment_method' => 'bank_transfer', 'items' => [['MP-ENG-002', 1], ['MP-FLD-001', 2]]],
            ['status' => 'pending', 'payment_method' => 'cash_on_delivery', 'items' => [['MP-SUS-001', 1]]],
        ];

        foreach ($seedOrders as $index => $seedOrder) {
            $subtotal = 0;
            $items = collect($seedOrder['items'])->map(function (array $line) use ($products, &$subtotal) {
                $product = $products->firstWhere('sku', $line[0]);
                $quantity = $line[1];
                $lineTotal = $product->price * $quantity;
                $subtotal += $lineTotal;

                return [
                    'product' => $product,
                    'quantity' => $quantity,
                    'line_total' => $lineTotal,
                ];
            });

            $shippingFee = $subtotal >= 300 ? 0 : 25;

            $order = Order::query()->create([
                'user_id' => $customer->id,
                'address_id' => $address->id,
                'order_number' => 'MP-SEED-' . str_pad((string) ($index + 1), 3, '0', STR_PAD_LEFT),
                'status' => $seedOrder['status'],
                'payment_method' => $seedOrder['payment_method'],
                'subtotal' => $subtotal,
                'shipping_fee' => $shippingFee,
                'total_amount' => $subtotal + $shippingFee,
                'recipient_name' => $address->recipient_name,
                'phone' => $address->phone,
                'address_line_1' => $address->address_line_1,
                'address_line_2' => $address->address_line_2,
                'city' => $address->city,
                'province' => $address->province,
                'postal_code' => $address->postal_code,
                'placed_at' => now()->subDays(5 - $index),
                'created_at' => now()->subDays(5 - $index),
                'updated_at' => now()->subDays(5 - $index),
            ]);

            foreach ($items as $item) {
                $order->items()->create([
                    'product_id' => $item['product']->id,
                    'product_name' => $item['product']->name,
                    'product_sku' => $item['product']->sku,
                    'quantity' => $item['quantity'],
                    'unit_price' => $item['product']->price,
                    'line_total' => $item['line_total'],
                ]);
            }
        }
    }
}
