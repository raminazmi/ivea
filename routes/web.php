<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CartController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\JobController;
use App\Http\Controllers\AdminController;
use Inertia\Inertia;

Route::get('/', [HomeController::class, 'index'])->name('home');

Route::get('/user-dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('user.dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// Contact routes
Route::get('/contact', [ContactController::class, 'create'])->name('contact');
Route::post('/contact', [ContactController::class, 'store'])->name('contact.store');

// About page
Route::get('/about', function () {
    return Inertia::render('About');
})->name('about');

// Projects page
Route::get('/projects', function () {
    return Inertia::render('Projects');
})->name('projects');

// Products routes
Route::get('/products', [App\Http\Controllers\ProductController::class, 'index'])->name('products');
Route::get('/products/{id}', [App\Http\Controllers\ProductController::class, 'show'])->name('products.show');
Route::get('/products/tab/{tab}', [App\Http\Controllers\ProductController::class, 'getByTab'])->name('products.by-tab');
Route::get('/products/category/{categoryId}', [App\Http\Controllers\ProductController::class, 'getByCategory'])->name('products.by-category');
Route::get('/api/products/featured', [App\Http\Controllers\ProductController::class, 'getFeatured'])->name('products.featured');
Route::get('/api/products/new', [App\Http\Controllers\ProductController::class, 'getNew'])->name('products.new');
Route::get('/api/products/bestsellers', [App\Http\Controllers\ProductController::class, 'getBestsellers'])->name('products.bestsellers');

// Jobs routes
Route::get('/jobs', [JobController::class, 'index'])->name('jobs');
Route::get('/jobs/{id}', [JobController::class, 'show'])->name('jobs.show');
Route::post('/jobs/apply', [JobController::class, 'apply'])->name('jobs.apply');
Route::get('/jobs/category/{category}', [JobController::class, 'getByCategory'])->name('jobs.by-category');

// Admin routes
Route::middleware(['auth', 'admin'])->group(function () {
    // Dashboard
    Route::get('/dashboard', [AdminController::class, 'dashboard'])->name('admin.dashboard');

    // Jobs management
    Route::get('/admin/jobs', [AdminController::class, 'jobs'])->name('admin.jobs.index');
    Route::get('/admin/jobs/create', [JobController::class, 'create'])->name('admin.jobs.create');
    Route::post('/admin/jobs', [JobController::class, 'store'])->name('admin.jobs.store');
    Route::get('/admin/jobs/{job}/edit', [JobController::class, 'edit'])->name('admin.jobs.edit');
    Route::put('/admin/jobs/{job}', [JobController::class, 'update'])->name('admin.jobs.update');
    Route::delete('/admin/jobs/{job}', [JobController::class, 'destroy'])->name('admin.jobs.destroy');

    // Applications management
    Route::get('/admin/applications', [AdminController::class, 'applications'])->name('admin.applications.index');
    Route::patch('/admin/applications/{application}/status', [AdminController::class, 'updateApplicationStatus'])->name('admin.applications.update-status');

    // Contacts management
    Route::get('/admin/contacts', [AdminController::class, 'contacts'])->name('admin.contacts.index');
    Route::patch('/admin/contacts/{contact}/status', [AdminController::class, 'updateContactStatus'])->name('admin.contacts.update-status');

    // Products management
    Route::get('/admin/products', [App\Http\Controllers\Admin\ProductController::class, 'index'])->name('admin.products.index');
    Route::get('/admin/products/create', [App\Http\Controllers\Admin\ProductController::class, 'create'])->name('admin.products.create');
    Route::post('/admin/products', [App\Http\Controllers\Admin\ProductController::class, 'store'])->name('admin.products.store');
    Route::get('/admin/products/{product}/edit', [App\Http\Controllers\Admin\ProductController::class, 'edit'])->name('admin.products.edit');
    Route::put('/admin/products/{product}', [App\Http\Controllers\Admin\ProductController::class, 'update'])->name('admin.products.update');
    Route::delete('/admin/products/{product}', [App\Http\Controllers\Admin\ProductController::class, 'destroy'])->name('admin.products.destroy');
    Route::patch('/admin/products/{product}/status', [App\Http\Controllers\Admin\ProductController::class, 'updateStatus'])->name('admin.products.update-status');
    Route::get('/admin/products/stats', [App\Http\Controllers\Admin\ProductController::class, 'stats'])->name('admin.products.stats');

    // Categories management
    Route::get('/admin/categories', [App\Http\Controllers\Admin\CategoryController::class, 'index'])->name('admin.categories.index');
    Route::get('/admin/categories/create', [App\Http\Controllers\Admin\CategoryController::class, 'create'])->name('admin.categories.create');
    Route::post('/admin/categories', [App\Http\Controllers\Admin\CategoryController::class, 'store'])->name('admin.categories.store');
    Route::get('/admin/categories/{category}/edit', [App\Http\Controllers\Admin\CategoryController::class, 'edit'])->name('admin.categories.edit');
    Route::put('/admin/categories/{category}', [App\Http\Controllers\Admin\CategoryController::class, 'update'])->name('admin.categories.update');
    Route::delete('/admin/categories/{category}', [App\Http\Controllers\Admin\CategoryController::class, 'destroy'])->name('admin.categories.destroy');
    Route::patch('/admin/categories/{category}/status', [App\Http\Controllers\Admin\CategoryController::class, 'updateStatus'])->name('admin.categories.update-status');
    Route::get('/admin/categories/stats', [App\Http\Controllers\Admin\CategoryController::class, 'stats'])->name('admin.categories.stats');

    // Existing contact routes
    Route::get('/admin/contacts', [ContactController::class, 'index'])->name('admin.contacts.index');
    Route::get('/admin/contacts/{contact}', [ContactController::class, 'show'])->name('admin.contacts.show');
    Route::patch('/admin/contacts/{contact}/status', [ContactController::class, 'updateStatus'])->name('admin.contacts.update-status');
});

// Admin contact routes
Route::middleware(['auth', 'admin'])->group(function () {
    Route::get('/admin/contacts', [ContactController::class, 'index'])->name('admin.contacts.index');
    Route::get('/admin/contacts/{contact}', [ContactController::class, 'show'])->name('admin.contacts.show');
    Route::patch('/admin/contacts/{contact}/status', [ContactController::class, 'updateStatus'])->name('admin.contacts.update-status');
});

// Cart routes
Route::get('/cart', [CartController::class, 'show'])->name('cart.show');
Route::post('/api/cart/items', [CartController::class, 'getCartItems'])->name('cart.items');

require __DIR__ . '/auth.php';
