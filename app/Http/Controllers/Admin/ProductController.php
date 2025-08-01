<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Category;
use App\Http\Requests\ProductRequest;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    /**
     * Display a listing of products for admin
     */
    public function index(Request $request)
    {
        $query = Product::with('category');

        // Search
        if ($request->has('search') && !empty($request->search)) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('brand', 'like', "%{$search}%")
                    ->orWhere('sku', 'like', "%{$search}%");
            });
        }

        // Filter by status
        if ($request->has('status') && $request->status !== 'all') {
            $query->where('status', $request->status);
        }

        // Filter by category
        if ($request->has('category') && $request->category !== 'all') {
            $query->where('category_id', $request->category);
        }

        // Filter by tab
        if ($request->has('tab') && $request->tab !== 'all') {
            $query->where('tab', $request->tab);
        }

        $products = $query->latest()->paginate(15);
        $categories = Category::active()->ordered()->get();

        return Inertia::render('Admin/Products/Index', [
            'products' => $products,
            'categories' => $categories,
            'filters' => $request->only(['search', 'status', 'category', 'tab']),
            'user' => auth()->user()
        ]);
    }

    /**
     * Show the form for creating a new product
     */
    public function create()
    {
        $categories = Category::active()->ordered()->get();

        return Inertia::render('Admin/Products/Create', [
            'categories' => $categories,
            'user' => auth()->user()
        ]);
    }

    /**
     * Store a newly created product
     */
    public function store(ProductRequest $request)
    {
        try {
            $data = $request->validated();

            // Set default colors if not provided
            if (!isset($data['colors'])) {
                $data['colors'] = ['#F0F7FF', '#FFEDED', '#FFF7ED'];
            }

            Product::create($data);

            return redirect()->route('admin.products.index')
                ->with('success', 'تم إنشاء المنتج بنجاح');
        } catch (\Exception $e) {
            return back()->with('error', 'حدث خطأ أثناء إنشاء المنتج');
        }
    }

    /**
     * Show the form for editing the specified product
     */
    public function edit($id)
    {
        $product = Product::findOrFail($id);
        $categories = Category::active()->ordered()->get();

        return Inertia::render('Admin/Products/Edit', [
            'product' => $product,
            'categories' => $categories,
            'user' => auth()->user()
        ]);
    }

    /**
     * Update the specified product
     */
    public function update(ProductRequest $request, $id)
    {
        try {
            $product = Product::findOrFail($id);
            $data = $request->validated();

            // Set default colors if not provided
            if (!isset($data['colors'])) {
                $data['colors'] = ['#F0F7FF', '#FFEDED', '#FFF7ED'];
            }

            $product->update($data);

            return redirect()->route('admin.products.index')
                ->with('success', 'تم تحديث المنتج بنجاح');
        } catch (\Exception $e) {
            return back()->with('error', 'حدث خطأ أثناء تحديث المنتج');
        }
    }

    /**
     * Remove the specified product
     */
    public function destroy($id)
    {
        try {
            $product = Product::findOrFail($id);
            $product->delete();

            return response()->json(['success' => 'تم حذف المنتج بنجاح']);
        } catch (\Exception $e) {
            return response()->json(['error' => 'حدث خطأ أثناء حذف المنتج'], 500);
        }
    }

    /**
     * Update product status
     */
    public function updateStatus(Request $request, $id)
    {
        try {
            $product = Product::findOrFail($id);
            $product->update(['status' => $request->status]);

            return response()->json(['success' => 'تم تحديث حالة المنتج بنجاح']);
        } catch (\Exception $e) {
            return response()->json(['error' => 'حدث خطأ أثناء تحديث الحالة'], 500);
        }
    }

    /**
     * Get product statistics
     */
    public function stats()
    {
        $stats = [
            'total' => Product::count(),
            'active' => Product::where('status', 'active')->count(),
            'inactive' => Product::where('status', 'inactive')->count(),
            'with_discount' => Product::withDiscount()->count(),
            'low_stock' => Product::where('stock', '<', 10)->count(),
            'out_of_stock' => Product::where('stock', 0)->count(),
        ];

        return response()->json($stats);
    }
}
