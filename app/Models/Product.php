<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'brand',
        'description',
        'price',
        'discount',
        'image',
        'rating',
        'tab',
        'category_id',
        'colors',
        'status',
        'stock',
        'sku',
        'weight',
        'dimensions',
        'specifications'
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'discount' => 'integer',
        'rating' => 'integer',
        'colors' => 'array',
        'dimensions' => 'array',
        'specifications' => 'array',
        'stock' => 'integer',
        'weight' => 'decimal:2'
    ];

    // Relationships
    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    // Scopes
    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }

    public function scopeByTab($query, $tab)
    {
        return $query->where('tab', $tab);
    }

    public function scopeByCategory($query, $categoryId)
    {
        return $query->where('category_id', $categoryId);
    }

    public function scopeWithDiscount($query)
    {
        return $query->whereNotNull('discount')->where('discount', '>', 0);
    }

    // Accessors
    public function getFinalPriceAttribute()
    {
        if ($this->discount) {
            return $this->price - ($this->price * $this->discount / 100);
        }
        return $this->price;
    }

    public function getDiscountAmountAttribute()
    {
        if ($this->discount) {
            return $this->price * $this->discount / 100;
        }
        return 0;
    }

    public function getHasDiscountAttribute()
    {
        return !is_null($this->discount) && $this->discount > 0;
    }

    public function getInStockAttribute()
    {
        return $this->stock > 0;
    }

    // Mutators
    public function setNameAttribute($value)
    {
        $this->attributes['name'] = ucfirst($value);
    }

    public function setBrandAttribute($value)
    {
        $this->attributes['brand'] = ucfirst($value);
    }
}
