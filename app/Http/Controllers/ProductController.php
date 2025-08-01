<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    /**
     * Display a listing of products for public page
     */
    public function index(Request $request)
    {
        $query = Product::with('category')->active();

        // Filter by category
        if ($request->has('category') && $request->category !== 'all') {
            $query->byCategory($request->category);
        }

        // Filter by tab
        if ($request->has('tab') && $request->tab !== 'all') {
            $query->byTab($request->tab);
        }

        // Search
        if ($request->has('search') && !empty($request->search)) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('brand', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            });
        }

        // Filter by price range
        if ($request->has('min_price')) {
            $query->where('price', '>=', $request->min_price);
        }
        if ($request->has('max_price')) {
            $query->where('price', '<=', $request->max_price);
        }

        // Filter by color
        if ($request->has('color') && !empty($request->color)) {
            $query->whereJsonContains('colors', $request->color);
        }

        // Sort
        $sortBy = $request->get('sort', 'created_at');
        $sortOrder = $request->get('order', 'desc');
        $query->orderBy($sortBy, $sortOrder);

        $products = $query->paginate(12);

        // Get categories for filter
        $categories = Category::active()->ordered()->get();

        return Inertia::render('Products', [
            'products' => $products,
            'categories' => $categories,
            'filters' => $request->only(['category', 'tab', 'search', 'min_price', 'max_price', 'color', 'sort', 'order'])
        ]);
    }

    /**
     * Display the specified product
     */
    public function show($id)
    {
        $product = Product::with('category')->active()->findOrFail($id);

        // Get related products from same category
        $relatedProducts = Product::with('category')
            ->active()
            ->byCategory($product->category_id)
            ->where('id', '!=', $product->id)
            ->limit(4)
            ->get();

        return Inertia::render('ProductDetail', [
            'product' => $product,
            'relatedProducts' => $relatedProducts
        ]);
    }

    /**
     * Get products by tab for CategoryShowcase
     */
    public function getByTab($tab)
    {
        $products = Product::with('category')
            ->active()
            ->byTab($tab)
            ->limit(8)
            ->get();

        return response()->json($products);
    }

    /**
     * Get products by category
     */
    public function getByCategory($categoryId)
    {
        $products = Product::with('category')
            ->active()
            ->byCategory($categoryId)
            ->paginate(12);

        return response()->json($products);
    }

    /**
     * Get featured products
     */
    public function getFeatured()
    {
        $products = Product::with('category')
            ->active()
            ->withDiscount()
            ->limit(6)
            ->get();

        return response()->json($products);
    }

    /**
     * Get new products
     */
    public function getNew()
    {
        $products = Product::with('category')
            ->active()
            ->byTab('new')
            ->latest()
            ->limit(8)
            ->get();

        return response()->json($products);
    }

    /**
     * Get bestsellers
     */
    public function getBestsellers()
    {
        $products = Product::with('category')
            ->active()
            ->byTab('bestsellers')
            ->limit(8)
            ->get();

        return response()->json($products);
    }
}
