import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { HiStar, HiShoppingCart, HiArrowLeft } from 'react-icons/hi';
import { useDispatch } from 'react-redux';
import { addToCart } from '@/store/features/cartSlice';

interface ProductDetailProps {
    product: {
        id: number;
        name: string;
        price: number;
        description: string;
        category: string;
        rating: number;
        images: string[];
    };
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product }) => {
    const [selectedImage, setSelectedImage] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const dispatch = useDispatch();

    const handleAddToCart = () => {
        dispatch(addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: quantity,
            image: product.images[0],
        }));
    };

    return (
        <>
            <Head title={product.name} />

            <div className="py-8">
                <div className="container mx-auto px-4">
                    <Link href="/products" className="inline-flex items-center text-indigo-600 hover:text-indigo-800 mb-6">
                        <HiArrowLeft className="ml-2" />
                        العودة للمنتجات
                    </Link>

                    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                        <div className="md:flex">
                            {/* Product Images */}
                            <div className="md:w-1/2 p-6">
                                <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-96" />

                                <div className="flex mt-4 space-x-3">
                                    {[1, 2, 3, 4].map((img, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setSelectedImage(index)}
                                            className={`bg-gray-200 border-2 border-dashed rounded-xl w-20 h-20 ${selectedImage === index ? 'ring-2 ring-indigo-500' : ''}`}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Product Info */}
                            <div className="md:w-1/2 p-6">
                                <h1 className="text-3xl font-bold mb-2">{product.name}</h1>

                                <div className="flex items-center mb-4">
                                    <div className="flex text-yellow-400">
                                        {[...Array(5)].map((_, i) => (
                                            <HiStar
                                                key={i}
                                                className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`}
                                            />
                                        ))}
                                    </div>
                                    <span className="text-gray-600 ml-2">({product.rating})</span>
                                </div>

                                <div className="text-2xl font-bold text-indigo-600 mb-6">{product.price} ر.س</div>

                                <p className="text-gray-700 mb-8">
                                    {product.description}
                                </p>

                                <div className="flex items-center mb-8">
                                    <span className="text-gray-700 mr-4">الكمية:</span>
                                    <div className="flex items-center border rounded-lg overflow-hidden">
                                        <button
                                            onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                            className="px-3 py-2 bg-gray-100 hover:bg-gray-200"
                                        >
                                            -
                                        </button>
                                        <span className="px-4 py-2">{quantity}</span>
                                        <button
                                            onClick={() => setQuantity(q => q + 1)}
                                            className="px-3 py-2 bg-gray-100 hover:bg-gray-200"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                <div className="flex space-x-4">
                                    <button
                                        onClick={handleAddToCart}
                                        className="flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-6 rounded-lg flex-1"
                                    >
                                        <HiShoppingCart className="ml-2" />
                                        أضف إلى السلة
                                    </button>
                                </div>

                                <div className="mt-8 pt-6 border-t border-gray-200">
                                    <h3 className="font-bold mb-3">تفاصيل المنتج</h3>
                                    <ul className="space-y-2 text-gray-600">
                                        <li><span className="font-medium">الفئة:</span> {product.category}</li>
                                        <li><span className="font-medium">الحالة:</span> جديد</li>
                                        <li><span className="font-medium">الضمان:</span> سنتان</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ProductDetail;