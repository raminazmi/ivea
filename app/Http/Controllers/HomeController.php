<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Category;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
        $featuredProducts = Product::active()->withDiscount()->take(8)->get();
        $categories = Category::active()->withCount('products')->ordered()->get();

        return Inertia::render('Home', [
            'featuredProducts' => $featuredProducts,
            'categories' => $categories,
        ]);
    }

    public function indexContact()
    {
        return Inertia::render('Contact');
    }
}
