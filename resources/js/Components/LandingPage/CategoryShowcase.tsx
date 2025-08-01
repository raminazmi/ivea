import React, { useState, useEffect } from 'react';
import SectionTitle from '../SectionTitle';
import ProductCard from '../Products/ProductCard';

interface Product {
    id: number;
    name: string;
    brand: string;
    price: number;
    discount?: number;
    image: string;
    rating: number;
    tab: string;
}

const ProductShowcase = () => {
    const [activeTab, setActiveTab] = useState('all');
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    const tabs = [
        { id: 'all', label: 'الكل' },
        { id: 'new', label: 'جديد' },
        { id: 'offers', label: 'عروض' },
        { id: 'bestsellers', label: 'الأكثر مبيعاً' },
    ];

    // Mock data as fallback
    const mockProducts = [
        {
            id: 1,
            name: 'كربي ناعم وأنيق',
            brand: 'Antartica',
            price: 536,
            image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=2070',
            tab: 'all',
            rating: 4,
            discount: 15
        },
        {
            id: 2,
            name: 'كنبة كلاسيكية',
            brand: 'Modern Style',
            price: 1249,
            image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=2070',
            tab: 'new',
            rating: 4,
            discount: 25
        },
        {
            id: 3,
            name: 'كرسي مكتب',
            brand: 'Ergonomic',
            price: 299,
            image: 'https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=1974',
            tab: 'offers',
            rating: 4,
            discount: 30
        },
        {
            id: 4,
            name: 'مصباح طاولة',
            brand: 'Modern Design',
            price: 129,
            image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=2070',
            tab: 'all',
            rating: 4
        },
        {
            id: 5,
            name: 'دولاب ملابس',
            brand: 'Premium Wood',
            price: 1599,
            image: 'https://images.unsplash.com/photo-1593696140826-c58b021acf8b?q=80&w=2070',
            tab: 'new',
            rating: 4,
            discount: 20
        },
        {
            id: 6,
            name: 'كنبة صغيرة',
            brand: 'Comfort Plus',
            price: 749,
            image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=1974',
            tab: 'bestsellers',
            rating: 4,
            discount: 35
        },
        {
            id: 7,
            name: 'طاولة قهوة',
            brand: 'Minimalist',
            price: 349,
            image: 'https://images.unsplash.com/photo-1503174971373-b1f69850bded?q=80&w=2013',
            tab: 'offers',
            rating: 4,
            discount: 10
        },
    ];

    // Fetch products from API
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const response = await fetch(`/api/products/${activeTab}`);
                if (response.ok) {
                    const data = await response.json();
                    setProducts(data);
                } else {
                    // Fallback to mock data if API fails
                    setProducts(mockProducts);
                }
            } catch (error) {
                console.error('Error fetching products:', error);
                // Fallback to mock data if API fails
                setProducts(mockProducts);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [activeTab]);

    const filteredProducts = activeTab === 'all'
        ? products
        : products.filter(prod => prod.tab === activeTab);

    return (
        <div className="min-h-screen py-8 md:py-16 px-4 relative">
            <div className="absolute inset-0 -z-10">
                <img
                    src="/images/bgCategory.png"
                    alt=""
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="max-w-7xl mx-auto relative">
                <div className="text-center mb-8 md:mb-12">
                    <SectionTitle text="تصاميمنا الجديدة" />
                    <p className="text-base md:text-lg text-[#64748B] max-w-2xl mx-auto">
                        قائمة بمنتجات جديدة مع صور وأسعار (كنب، كراسي، دولاب...).
                    </p>
                </div>

                {/* Tabs Navigation - Responsive */}
                <div className="flex justify-center mb-8 md:mb-12">
                    <div className="inline-flex flex-wrap justify-center gap-2 md:gap-4">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-4 py-1 md:px-6 md:py-2 rounded-full text-sm md:text-base font-medium transition-all duration-300 ${activeTab === tab.id
                                    ? 'bg-primary-black text-white shadow-md'
                                    : 'bg-white text-[#64748B] hover:bg-[#F0F7FF]'
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="flex justify-center items-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-yellow"></div>
                    </div>
                )}

                {/* Product Grid - Responsive */}
                {!loading && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
                        {filteredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}

                {/* Empty State */}
                {!loading && filteredProducts.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-gray-500 text-lg">لا توجد منتجات متاحة في هذه الفئة</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductShowcase;