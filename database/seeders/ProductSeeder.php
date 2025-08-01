<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Product;
use App\Models\Category;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $products = [
            // ستائر نبش
            [
                'name' => 'ستائر نبش كلاسيكية',
                'brand' => 'Antartica',
                'description' => 'ستائر نبش كلاسيكية عالية الجودة',
                'price' => 536.00,
                'discount' => 15,
                'image' => '/images/curtain1.png',
                'rating' => 4,
                'tab' => 'all',
                'category_id' => 1,
                'colors' => ['#F0F7FF', '#FFEDED', '#FFF7ED'],
                'status' => 'active',
                'stock' => 50,
                'sku' => 'CUR-001'
            ],
            [
                'name' => 'ستائر نبش عصرية',
                'brand' => 'Modern Style',
                'description' => 'ستائر نبش بتصميم عصري',
                'price' => 420.00,
                'discount' => 25,
                'image' => '/images/curtain2.png',
                'rating' => 4,
                'tab' => 'new',
                'category_id' => 1,
                'colors' => ['#F0F7FF', '#FFEDED', '#FFF7ED'],
                'status' => 'active',
                'stock' => 30,
                'sku' => 'CUR-002'
            ],
            // ستائر قماشية
            [
                'name' => 'ستائر قماشية فاخرة',
                'brand' => 'Luxury Curtains',
                'description' => 'ستائر قماشية فاخرة عالية الجودة',
                'price' => 720.00,
                'discount' => 30,
                'image' => '/images/curtain3.png',
                'rating' => 5,
                'tab' => 'bestsellers',
                'category_id' => 2,
                'colors' => ['#F0F7FF', '#FFEDED', '#FFF7ED'],
                'status' => 'active',
                'stock' => 25,
                'sku' => 'CUR-003'
            ],
            [
                'name' => 'ستائر قماشية بسيطة',
                'brand' => 'Simple Design',
                'description' => 'ستائر قماشية بتصميم بسيط وأنيق',
                'price' => 380.00,
                'image' => '/images/curtain4.png',
                'rating' => 4,
                'tab' => 'all',
                'category_id' => 2,
                'colors' => ['#F0F7FF', '#FFEDED', '#FFF7ED'],
                'status' => 'active',
                'stock' => 40,
                'sku' => 'CUR-004'
            ],
            // ستائر شفافة
            [
                'name' => 'ستائر شفافة خفيفة',
                'brand' => 'Light Curtains',
                'description' => 'ستائر شفافة خفيفة للضوء الطبيعي',
                'price' => 320.00,
                'discount' => 20,
                'image' => '/images/curtain5.png',
                'rating' => 4,
                'tab' => 'offers',
                'category_id' => 3,
                'colors' => ['#F0F7FF', '#FFEDED', '#FFF7ED'],
                'status' => 'active',
                'stock' => 35,
                'sku' => 'CUR-005'
            ],
            [
                'name' => 'ستائر شفافة مطرزة',
                'brand' => 'Embroidered',
                'description' => 'ستائر شفافة مع تطريز أنيق',
                'price' => 450.00,
                'image' => '/images/curtain6.png',
                'rating' => 5,
                'tab' => 'new',
                'category_id' => 3,
                'colors' => ['#F0F7FF', '#FFEDED', '#FFF7ED'],
                'status' => 'active',
                'stock' => 20,
                'sku' => 'CUR-006'
            ],
            // ستائر معتمة
            [
                'name' => 'ستائر معتمة للحماية',
                'brand' => 'Blackout',
                'description' => 'ستائر معتمة للحماية الكاملة من الضوء',
                'price' => 580.00,
                'discount' => 35,
                'image' => '/images/curtain7.png',
                'rating' => 4,
                'tab' => 'bestsellers',
                'category_id' => 4,
                'colors' => ['#F0F7FF', '#FFEDED', '#FFF7ED'],
                'status' => 'active',
                'stock' => 15,
                'sku' => 'CUR-007'
            ],
            [
                'name' => 'ستائر معتمة كلاسيكية',
                'brand' => 'Classic Blackout',
                'description' => 'ستائر معتمة بتصميم كلاسيكي',
                'price' => 520.00,
                'image' => '/images/curtain8.png',
                'rating' => 4,
                'tab' => 'all',
                'category_id' => 4,
                'colors' => ['#F0F7FF', '#FFEDED', '#FFF7ED'],
                'status' => 'active',
                'stock' => 28,
                'sku' => 'CUR-008'
            ],
            // ستائر رومانية
            [
                'name' => 'ستائر رومانية أنيقة',
                'brand' => 'Roman Style',
                'description' => 'ستائر رومانية بتصميم أنيق',
                'price' => 650.00,
                'discount' => 40,
                'image' => '/images/curtain9.png',
                'rating' => 5,
                'tab' => 'offers',
                'category_id' => 5,
                'colors' => ['#F0F7FF', '#FFEDED', '#FFF7ED'],
                'status' => 'active',
                'stock' => 12,
                'sku' => 'CUR-009'
            ],
            [
                'name' => 'ستائر رومانية بسيطة',
                'brand' => 'Simple Roman',
                'description' => 'ستائر رومانية بتصميم بسيط',
                'price' => 480.00,
                'image' => '/images/curtain10.png',
                'rating' => 4,
                'tab' => 'new',
                'category_id' => 5,
                'colors' => ['#F0F7FF', '#FFEDED', '#FFF7ED'],
                'status' => 'active',
                'stock' => 22,
                'sku' => 'CUR-010'
            ],
            // كنب وأرائك
            [
                'name' => 'كنبة ناعمة وأنيقة',
                'brand' => 'Comfort Plus',
                'description' => 'كنبة ناعمة وأنيقة للراحة القصوى',
                'price' => 1249.00,
                'discount' => 25,
                'image' => '/images/sofa3.png',
                'rating' => 5,
                'tab' => 'bestsellers',
                'category_id' => 6,
                'colors' => ['#F0F7FF', '#FFEDED', '#FFF7ED'],
                'status' => 'active',
                'stock' => 8,
                'sku' => 'SOFA-001'
            ],
            [
                'name' => 'كنبة كلاسيكية',
                'brand' => 'Classic Sofa',
                'description' => 'كنبة كلاسيكية بتصميم تقليدي',
                'price' => 1599.00,
                'discount' => 20,
                'image' => '/images/sofa3.png',
                'rating' => 4,
                'tab' => 'new',
                'category_id' => 6,
                'colors' => ['#F0F7FF', '#FFEDED', '#FFF7ED'],
                'status' => 'active',
                'stock' => 5,
                'sku' => 'SOFA-002'
            ],
            // كراسي
            [
                'name' => 'كرسي مكتب مريح',
                'brand' => 'Ergonomic',
                'description' => 'كرسي مكتب مريح للعمل الطويل',
                'price' => 299.00,
                'discount' => 30,
                'image' => '/images/sofa3.png',
                'rating' => 4,
                'tab' => 'offers',
                'category_id' => 7,
                'colors' => ['#F0F7FF', '#FFEDED', '#FFF7ED'],
                'status' => 'active',
                'stock' => 25,
                'sku' => 'CHAIR-001'
            ],
            [
                'name' => 'كرسي طاولة أنيق',
                'brand' => 'Elegant Chair',
                'description' => 'كرسي طاولة أنيق للضيافة',
                'price' => 199.00,
                'image' => '/images/sofa3.png',
                'rating' => 4,
                'tab' => 'all',
                'category_id' => 7,
                'colors' => ['#F0F7FF', '#FFEDED', '#FFF7ED'],
                'status' => 'active',
                'stock' => 30,
                'sku' => 'CHAIR-002'
            ],
            // طاولات
            [
                'name' => 'طاولة قهوة كلاسيكية',
                'brand' => 'Classic Table',
                'description' => 'طاولة قهوة بتصميم كلاسيكي',
                'price' => 349.00,
                'discount' => 15,
                'image' => '/images/sofa3.png',
                'rating' => 4,
                'tab' => 'offers',
                'category_id' => 8,
                'colors' => ['#F0F7FF', '#FFEDED', '#FFF7ED'],
                'status' => 'active',
                'stock' => 18,
                'sku' => 'TABLE-001'
            ],
            [
                'name' => 'طاولة طعام عائلية',
                'brand' => 'Family Table',
                'description' => 'طاولة طعام عائلية كبيرة',
                'price' => 899.00,
                'image' => '/images/sofa3.png',
                'rating' => 5,
                'tab' => 'new',
                'category_id' => 8,
                'colors' => ['#F0F7FF', '#FFEDED', '#FFF7ED'],
                'status' => 'active',
                'stock' => 10,
                'sku' => 'TABLE-002'
            ],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}
