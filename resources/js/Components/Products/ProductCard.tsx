import React from 'react';

interface ProductCardProps {
    product: {
        id: number;
        name: string;
        brand: string;
        price: number;
        discount?: number;
        image: string;
        rating: number;
    };
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const colors = ['#F0F7FF', '#FFEDED', '#FFF7ED'];

    return (
        <div className="group transition-all duration-300 hover:-translate-y-1">
            <div className="bg-white rounded-2xl overflow-hidden shadow-md transition-all duration-300 group-hover:shadow-lg">
                {/* Product Image */}
                <div className="relative h-36 md:h-44 bg-white rounded-t-xl overflow-hidden">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Discount Tag */}
                    {product.discount && (
                        <div className="absolute top-2 right-2 bg-primary-yellow text-white rounded-full w-8 h-8 flex items-center justify-center text-xs font-bold">
                            %{product.discount}
                        </div>
                    )}

                    {/* Hover Buttons */}
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <div className="flex flex-col space-y-2">
                            <button className="bg-white text-gray-900 px-3 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors text-sm">
                                عرض التفاصيل
                            </button>
                            <button className="bg-primary-yellow text-gray-900 px-3 py-2 rounded-lg font-medium hover:bg-yellow-400 transition-colors text-sm">
                                عرض الخيارات
                            </button>
                        </div>
                    </div>
                </div>

                {/* Product Info */}
                <div className="p-3 md:p-4 lg:p-5 text-start">
                    <h3 className="font-bold text-lg md:text-xl text-[#0D1F40]">{product.name}</h3>
                    <p className="text-xs md:text-sm text-[#64748B] mt-1">{product.brand}</p>

                    {/* Color Options */}
                    <div className="flex justify-start mt-2 mb-1">
                        {colors.map((color, idx) => (
                            <div
                                key={idx}
                                className="w-3 h-3 md:w-4 md:h-4 rounded-full mx-1 border border-[#CBD5E1]"
                                style={{ backgroundColor: color }}
                            />
                        ))}
                    </div>

                    <div className="mt-2 flex justify-between items-center">
                        <div className='flex flex-col'>
                            <span className="text-xs md:text-sm text-[#64748B]">السعر يبدأ من</span>
                            <div className="flex justify-start items-center gap-1 md:gap-2">
                                <p className="text-base md:text-lg font-bold text-[#0D1F40]">{product.price}</p>
                                <img
                                    src="/images/sar-currency(black).svg"
                                    alt={product.name}
                                    className="w-4 h-4 md:w-5 md:h-5"
                                />
                            </div>
                        </div>
                        <button
                            type="button"
                            title="add to card"
                            className="bg-primary-yellow rounded-full p-1 md:p-2 shadow-sm hover:bg-yellow-500 transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5 text-[#0D1F40]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard; 