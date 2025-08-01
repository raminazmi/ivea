import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import AppLayout from '@/Components/LandingPage/Layout/AppLayout';
import CoverSection from '@/Components/LandingPage/Layout/CoverSection';
import ProductCard from '@/Components/Products/ProductCard';
import ProductFilters from '@/Components/Products/ProductFilters';
import ProductPagination from '@/Components/Products/ProductPagination';
import ContactUs from '@/Components/LandingPage/ContactUs';

interface Product {
    id: number;
    name: string;
    brand: string;
    price: number;
    discount?: number;
    image: string;
    rating: number;
    category?: {
        id: number;
        name: string;
    };
}

interface Category {
    id: number;
    name: string;
    slug: string;
}

interface ProductsProps {
    products: {
        data: Product[];
        current_page: number;
        last_page: number;
        total: number;
        per_page: number;
    };
    categories: Category[];
    filters: any;
}

const Products: React.FC<ProductsProps> = ({ products, categories, filters }) => {
    const [currentPage, setCurrentPage] = useState(products.current_page);
    const [currentFilters, setCurrentFilters] = useState(filters);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        router.get('/products', { ...currentFilters, page }, { preserveState: true });
    };

    const handleFilterChange = (newFilters: any) => {
        setCurrentFilters(newFilters);
        setCurrentPage(1);
        router.get('/products', { ...newFilters, page: 1 }, { preserveState: true });
    };

    return (
        <AppLayout>
            <Head title="المنتجات" />

            <CoverSection
                imageUrl="/images/products_cover.png"
                title="تصفح المنتجات"
                subtitle="اكتشف مجموعتنا المتنوعة من المنتجات"
                description="ستائر، أثاث، وأكثر من ذلك"
                socialLinks={{
                    facebook: 'https://facebook.com',
                    twitter: 'https://twitter.com',
                    instagram: 'https://instagram.com',
                    linkedin: 'https://linkedin.com',
                }}
            />

            {/* Products Section */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Filters Sidebar */}
                        <div className="lg:w-1/4">
                            <ProductFilters onFilterChange={handleFilterChange} />
                        </div>

                        {/* Products Grid */}
                        <div className="lg:w-3/4">
                            {/* Products Header */}
                            <div className="flex justify-between items-center mb-8">
                                <h2 className="text-2xl font-bold text-gray-900">
                                    المنتجات ({products.total})
                                </h2>
                                <div className="flex items-center space-x-4">
                                    <select
                                        className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-yellow focus:border-transparent"
                                        onChange={(e) => handleFilterChange({ ...currentFilters, sort: e.target.value })}
                                        value={currentFilters.sort || 'created_at'}
                                        title="ترتيب المنتجات"
                                    >
                                        <option value="created_at">الأحدث</option>
                                        <option value="price">السعر: من الأقل للأعلى</option>
                                        <option value="price_desc">السعر: من الأعلى للأقل</option>
                                        <option value="name">الاسم: أ-ي</option>
                                        <option value="name_desc">الاسم: ي-أ</option>
                                    </select>
                                </div>
                            </div>

                            {/* Products Grid */}
                            {products.data.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {products.data.map((product) => (
                                        <ProductCard key={product.id} product={product} />
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-12">
                                    <div className="text-gray-500 text-lg mb-4">
                                        لا توجد منتجات متاحة
                                    </div>
                                    <p className="text-gray-400">
                                        جرب تغيير الفلاتر أو البحث عن منتجات أخرى
                                    </p>
                                </div>
                            )}

                            {/* Pagination */}
                            {products.last_page > 1 && (
                                <ProductPagination
                                    currentPage={currentPage}
                                    totalPages={products.last_page}
                                    onPageChange={handlePageChange}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <ContactUs />
        </AppLayout>
    );
};

export default Products;