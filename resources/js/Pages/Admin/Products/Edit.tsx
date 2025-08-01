import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

interface Category {
    id: number;
    name: string;
}

interface Product {
    id: number;
    name: string;
    brand: string;
    description: string;
    price: number;
    discount?: number;
    image: string;
    rating: number;
    tab: string;
    category_id: number;
    colors: string[];
    status: string;
    stock: number;
    sku?: string;
    weight?: number;
    dimensions?: {
        width?: string;
        height?: string;
        depth?: string;
    };
    specifications?: any;
}

interface EditProductProps {
    product: Product;
    categories: Category[];
    user: any;
}

const EditProduct: React.FC<EditProductProps> = ({ product, categories, user }) => {
    const { data, setData, put, processing, errors } = useForm({
        name: product.name,
        brand: product.brand,
        description: product.description || '',
        price: product.price.toString(),
        discount: product.discount?.toString() || '',
        image: product.image,
        rating: product.rating,
        tab: product.tab,
        category_id: product.category_id.toString(),
        colors: product.colors || ['#F0F7FF', '#FFEDED', '#FFF7ED'],
        status: product.status,
        stock: product.stock,
        sku: product.sku || '',
        weight: product.weight?.toString() || '',
        dimensions: {
            width: product.dimensions?.width || '',
            height: product.dimensions?.height || '',
            depth: product.dimensions?.depth || ''
        },
        specifications: product.specifications || {}
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/admin/products/${product.id}`);
    };

    const addColor = () => {
        setData('colors', [...data.colors, '#000000']);
    };

    const removeColor = (index: number) => {
        const newColors = data.colors.filter((_, i) => i !== index);
        setData('colors', newColors);
    };

    const updateColor = (index: number, color: string) => {
        const newColors = [...data.colors];
        newColors[index] = color;
        setData('colors', newColors);
    };

    return (
        <AdminLayout user={user}>
            <Head title="تعديل المنتج" />

            <div className="p-6">
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-900">تعديل المنتج</h1>
                    <Link
                        href="/admin/products"
                        className="bg-gray-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-gray-600 transition-colors"
                    >
                        العودة للمنتجات
                    </Link>
                </div>

                {/* Form */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Basic Information */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    اسم المنتج *
                                </label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-yellow focus:border-transparent"
                                    placeholder="اسم المنتج"
                                />
                                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    العلامة التجارية *
                                </label>
                                <input
                                    type="text"
                                    value={data.brand}
                                    onChange={(e) => setData('brand', e.target.value)}
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-yellow focus:border-transparent"
                                    placeholder="العلامة التجارية"
                                />
                                {errors.brand && <p className="text-red-500 text-sm mt-1">{errors.brand}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    السعر *
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    value={data.price}
                                    onChange={(e) => setData('price', e.target.value)}
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-yellow focus:border-transparent"
                                    placeholder="0.00"
                                />
                                {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    نسبة الخصم (%)
                                </label>
                                <input
                                    type="number"
                                    min="0"
                                    max="100"
                                    value={data.discount}
                                    onChange={(e) => setData('discount', e.target.value)}
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-yellow focus:border-transparent"
                                    placeholder="0"
                                />
                                {errors.discount && <p className="text-red-500 text-sm mt-1">{errors.discount}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    الفئة *
                                </label>
                                <select
                                    value={data.category_id}
                                    onChange={(e) => setData('category_id', e.target.value)}
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-yellow focus:border-transparent"
                                    title="اختر الفئة"
                                >
                                    <option value="">اختر الفئة</option>
                                    {categories.map((category) => (
                                        <option key={category.id} value={category.id}>
                                            {category.name}
                                        </option>
                                    ))}
                                </select>
                                {errors.category_id && <p className="text-red-500 text-sm mt-1">{errors.category_id}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    التصنيف *
                                </label>
                                <select
                                    value={data.tab}
                                    onChange={(e) => setData('tab', e.target.value)}
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-yellow focus:border-transparent"
                                    title="اختر التصنيف"
                                >
                                    <option value="all">الكل</option>
                                    <option value="new">جديد</option>
                                    <option value="offers">عروض</option>
                                    <option value="bestsellers">الأكثر مبيعاً</option>
                                </select>
                                {errors.tab && <p className="text-red-500 text-sm mt-1">{errors.tab}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    صورة المنتج *
                                </label>
                                <input
                                    type="text"
                                    value={data.image}
                                    onChange={(e) => setData('image', e.target.value)}
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-yellow focus:border-transparent"
                                    placeholder="/images/product.jpg"
                                />
                                {errors.image && <p className="text-red-500 text-sm mt-1">{errors.image}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    التقييم
                                </label>
                                <select
                                    value={data.rating}
                                    onChange={(e) => setData('rating', parseInt(e.target.value))}
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-yellow focus:border-transparent"
                                    title="اختر التقييم"
                                >
                                    <option value={1}>1 نجمة</option>
                                    <option value={2}>2 نجوم</option>
                                    <option value={3}>3 نجوم</option>
                                    <option value={4}>4 نجوم</option>
                                    <option value={5}>5 نجوم</option>
                                </select>
                                {errors.rating && <p className="text-red-500 text-sm mt-1">{errors.rating}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    المخزون
                                </label>
                                <input
                                    type="number"
                                    min="0"
                                    value={data.stock}
                                    onChange={(e) => setData('stock', parseInt(e.target.value))}
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-yellow focus:border-transparent"
                                    placeholder="0"
                                />
                                {errors.stock && <p className="text-red-500 text-sm mt-1">{errors.stock}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    رمز المنتج (SKU)
                                </label>
                                <input
                                    type="text"
                                    value={data.sku}
                                    onChange={(e) => setData('sku', e.target.value)}
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-yellow focus:border-transparent"
                                    placeholder="PROD-001"
                                />
                                {errors.sku && <p className="text-red-500 text-sm mt-1">{errors.sku}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    الحالة *
                                </label>
                                <select
                                    value={data.status}
                                    onChange={(e) => setData('status', e.target.value)}
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-yellow focus:border-transparent"
                                    title="اختر الحالة"
                                >
                                    <option value="active">نشط</option>
                                    <option value="inactive">غير نشط</option>
                                </select>
                                {errors.status && <p className="text-red-500 text-sm mt-1">{errors.status}</p>}
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                وصف المنتج
                            </label>
                            <textarea
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                rows={4}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-yellow focus:border-transparent"
                                placeholder="وصف المنتج..."
                            />
                            {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
                        </div>

                        {/* Colors */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                الألوان المتاحة
                            </label>
                            <div className="flex flex-wrap gap-2 mb-2">
                                {data.colors.map((color, index) => (
                                    <div key={index} className="flex items-center gap-2">
                                        <input
                                            title="اختر اللون"
                                            type="color"
                                            value={color}
                                            onChange={(e) => updateColor(index, e.target.value)}
                                            className="w-10 h-10 border border-gray-300 rounded"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => removeColor(index)}
                                            className="text-red-500 hover:text-red-700"
                                        >
                                            ×
                                        </button>
                                    </div>
                                ))}
                                <button
                                    type="button"
                                    onClick={addColor}
                                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
                                >
                                    إضافة لون
                                </button>
                            </div>
                            {errors.colors && <p className="text-red-500 text-sm mt-1">{errors.colors}</p>}
                        </div>

                        {/* Dimensions */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                الأبعاد (سم)
                            </label>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-xs text-gray-600 mb-1">العرض</label>
                                    <input
                                        type="number"
                                        step="0.1"
                                        value={data.dimensions.width}
                                        onChange={(e) => setData('dimensions', { ...data.dimensions, width: e.target.value })}
                                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-yellow focus:border-transparent"
                                        placeholder="0"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-gray-600 mb-1">الارتفاع</label>
                                    <input
                                        type="number"
                                        step="0.1"
                                        value={data.dimensions.height}
                                        onChange={(e) => setData('dimensions', { ...data.dimensions, height: e.target.value })}
                                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-yellow focus:border-transparent"
                                        placeholder="0"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-gray-600 mb-1">العمق</label>
                                    <input
                                        type="number"
                                        step="0.1"
                                        value={data.dimensions.depth}
                                        onChange={(e) => setData('dimensions', { ...data.dimensions, depth: e.target.value })}
                                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-yellow focus:border-transparent"
                                        placeholder="0"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Weight */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                الوزن (كجم)
                            </label>
                            <input
                                type="number"
                                step="0.01"
                                value={data.weight}
                                onChange={(e) => setData('weight', e.target.value)}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-yellow focus:border-transparent"
                                placeholder="0.00"
                            />
                            {errors.weight && <p className="text-red-500 text-sm mt-1">{errors.weight}</p>}
                        </div>

                        {/* Submit Button */}
                        <div className="flex justify-end space-x-4 rtl:space-x-reverse">
                            <Link
                                href="/admin/products"
                                className="bg-gray-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-600 transition-colors"
                            >
                                إلغاء
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-primary-yellow text-gray-900 px-6 py-2 rounded-lg font-medium hover:bg-yellow-400 transition-colors disabled:opacity-50"
                            >
                                {processing ? 'جاري الحفظ...' : 'حفظ التغييرات'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
};

export default EditProduct;
