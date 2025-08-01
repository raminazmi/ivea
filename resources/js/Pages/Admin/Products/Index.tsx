import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

interface Product {
    id: number;
    name: string;
    brand: string;
    price: number;
    discount?: number;
    status: string;
    stock: number;
    image: string;
    category: {
        id: number;
        name: string;
    };
    created_at: string;
}

interface ProductsIndexProps {
    products: {
        data: Product[];
        current_page: number;
        last_page: number;
        total: number;
    };
    categories: Array<{ id: number; name: string }>;
    filters: any;
    user: any;
}

const ProductsIndex: React.FC<ProductsIndexProps> = ({ products, categories, filters, user }) => {
    const [searchTerm, setSearchTerm] = useState(filters.search || '');
    const [statusFilter, setStatusFilter] = useState(filters.status || 'all');
    const [categoryFilter, setCategoryFilter] = useState(filters.category || 'all');
    const [tabFilter, setTabFilter] = useState(filters.tab || 'all');

    const handleSearch = () => {
        router.get('/admin/products', {
            search: searchTerm,
            status: statusFilter,
            category: categoryFilter,
            tab: tabFilter,
        });
    };

    const handleStatusChange = (productId: number, newStatus: string) => {
        router.patch(`/admin/products/${productId}/status`, { status: newStatus }, {
            onSuccess: () => {
                // Refresh the page to show updated data
                router.reload();
            },
        });
    };

    const handleDelete = (productId: number) => {
        if (confirm('هل أنت متأكد من حذف هذا المنتج؟')) {
            router.delete(`/admin/products/${productId}`, {
                onSuccess: () => {
                    router.reload();
                },
            });
        }
    };

    const getStatusBadge = (status: string) => {
        const statusClasses = {
            active: 'bg-green-100 text-green-800',
            inactive: 'bg-red-100 text-red-800',
        };
        return (
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusClasses[status as keyof typeof statusClasses]}`}>
                {status === 'active' ? 'نشط' : 'غير نشط'}
            </span>
        );
    };

    const getStockBadge = (stock: number) => {
        if (stock === 0) {
            return <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800">نفذ المخزون</span>;
        } else if (stock < 10) {
            return <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">مخزون منخفض</span>;
        } else {
            return <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">متوفر</span>;
        }
    };

    return (
        <AdminLayout user={user}>
            <Head title="إدارة المنتجات" />

            <div className="p-6">
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-900">إدارة المنتجات</h1>
                    <Link
                        href="/admin/products/create"
                        className="bg-primary-yellow text-gray-900 px-4 py-2 rounded-lg font-medium hover:bg-yellow-400 transition-colors"
                    >
                        إضافة منتج جديد
                    </Link>
                </div>

                {/* Filters */}
                <div className="bg-white p-6 rounded-lg shadow-md mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">البحث</label>
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="اسم المنتج، العلامة التجارية..."
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-yellow focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">الحالة</label>
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-yellow focus:border-transparent"
                                title="فلتر الحالة"
                            >
                                <option value="all">الكل</option>
                                <option value="active">نشط</option>
                                <option value="inactive">غير نشط</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">الفئة</label>
                            <select
                                value={categoryFilter}
                                onChange={(e) => setCategoryFilter(e.target.value)}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-yellow focus:border-transparent"
                                title="فلتر الفئة"
                            >
                                <option value="all">الكل</option>
                                {categories.map((category) => (
                                    <option key={category.id} value={category.id}>
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">التصنيف</label>
                            <select
                                value={tabFilter}
                                onChange={(e) => setTabFilter(e.target.value)}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-yellow focus:border-transparent"
                                title="فلتر التصنيف"
                            >
                                <option value="all">الكل</option>
                                <option value="new">جديد</option>
                                <option value="offers">عروض</option>
                                <option value="bestsellers">الأكثر مبيعاً</option>
                            </select>
                        </div>
                    </div>
                    <div className="mt-4">
                        <button
                            onClick={handleSearch}
                            className="bg-primary-yellow text-gray-900 px-4 py-2 rounded-lg font-medium hover:bg-yellow-400 transition-colors"
                        >
                            تطبيق الفلاتر
                        </button>
                    </div>
                </div>

                {/* Products Table */}
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        المنتج
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        الفئة
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        السعر
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        المخزون
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        الحالة
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        التاريخ
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        الإجراءات
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {products.data.map((product) => (
                                    <tr key={product.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="flex-shrink-0 h-10 w-10">
                                                    <img
                                                        className="h-10 w-10 rounded-lg object-cover"
                                                        src={product.image || '/images/placeholder.png'}
                                                        alt={product.name}
                                                    />
                                                </div>
                                                <div className="mr-4">
                                                    <div className="text-sm font-medium text-gray-900">
                                                        {product.name}
                                                    </div>
                                                    <div className="text-sm text-gray-500">
                                                        {product.brand}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {product.category?.name}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            <div>
                                                <span className="font-medium">{product.price} ريال</span>
                                                {product.discount && (
                                                    <span className="text-red-600 text-xs mr-2">
                                                        خصم {product.discount}%
                                                    </span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {getStockBadge(product.stock)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {getStatusBadge(product.status)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {new Date(product.created_at).toLocaleDateString('ar-SA')}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <div className="flex space-x-2 rtl:space-x-reverse">
                                                <Link
                                                    href={`/admin/products/${product.id}/edit`}
                                                    className="text-primary-yellow hover:text-yellow-600"
                                                >
                                                    تعديل
                                                </Link>
                                                <button
                                                    onClick={() => handleStatusChange(product.id, product.status === 'active' ? 'inactive' : 'active')}
                                                    className={`${product.status === 'active'
                                                        ? 'text-red-600 hover:text-red-800'
                                                        : 'text-green-600 hover:text-green-800'
                                                        }`}
                                                >
                                                    {product.status === 'active' ? 'إيقاف' : 'تفعيل'}
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(product.id)}
                                                    className="text-red-600 hover:text-red-800"
                                                >
                                                    حذف
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Empty State */}
                    {products.data.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-gray-500 text-lg">لا توجد منتجات متاحة</p>
                        </div>
                    )}
                </div>

                {/* Pagination */}
                {products.last_page > 1 && (
                    <div className="mt-6 flex justify-center">
                        <nav className="flex space-x-2 rtl:space-x-reverse">
                            {Array.from({ length: products.last_page }, (_, i) => i + 1).map((page) => (
                                <button
                                    key={page}
                                    onClick={() => router.get('/admin/products', { ...filters, page })}
                                    className={`px-3 py-2 text-sm font-medium rounded-lg ${page === products.current_page
                                        ? 'bg-primary-yellow text-gray-900'
                                        : 'bg-white text-gray-500 hover:bg-gray-50'
                                        }`}
                                >
                                    {page}
                                </button>
                            ))}
                        </nav>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
};

export default ProductsIndex;
