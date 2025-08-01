import React, { useState } from 'react';
import { HiSearch, HiChevronDown, HiChevronUp } from 'react-icons/hi';

interface ProductFiltersProps {
    onFilterChange: (filters: any) => void;
}

const ProductFilters: React.FC<ProductFiltersProps> = ({ onFilterChange }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [expandedSections, setExpandedSections] = useState({
        color: false,
        size: false,
        openingMethod: false,
        railType: false,
        lining: false
    });

    const toggleSection = (section: keyof typeof expandedSections) => {
        setExpandedSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }));
    };

    const categories = [
        { name: 'الكل', count: 110 },
        { name: 'ستائر نبش', count: 125 },
        { name: 'ستائر قماشية', count: 89 },
        { name: 'ستائر شفافة', count: 67 },
        { name: 'ستائر معتمة', count: 45 },
        { name: 'ستائر رومانية', count: 34 }
    ];

    const colors = ['أبيض', 'أسود', 'رمادي', 'أزرق', 'أحمر', 'أخضر', 'أصفر', 'بني'];
    const sizes = ['صغير', 'متوسط', 'كبير', 'مخصص'];
    const openingMethods = ['يدوي', 'كهربائي', 'أوتوماتيكي'];
    const railTypes = ['معدني', 'بلاستيك', 'خشبي', 'ألمنيوم'];
    const liningOptions = ['بدون بطانة', 'مع بطانة', 'بطانة معتمة'];

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-900 mb-6">تصفية الكل</h3>

            {/* Search */}
            <div className="mb-6">
                <div className="relative">
                    <HiSearch className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="البحث"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pr-10 pl-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-yellow focus:border-transparent"
                    />
                </div>
            </div>

            {/* Categories */}
            <div className="mb-6">
                <h4 className="font-bold text-gray-900 mb-3">الفئات</h4>
                <div className="space-y-2">
                    {categories.map((category, index) => (
                        <label key={index} className="flex items-center px-3 cursor-pointer">
                            <input
                                type="checkbox"
                                className="w-4 h-4 me-2 text-primary-yellow border-gray-300 rounded focus:ring-primary-yellow"
                            />
                            <span className="text-gray-700">{category.name} {category.count}</span>
                        </label>
                    ))}
                </div>
            </div>

            {/* Color Filter */}
            <div className="mb-6">
                <button
                    onClick={() => toggleSection('color')}
                    className="flex items-center justify-between w-full text-left font-bold text-gray-900 mb-3"
                >
                    اللون
                    {expandedSections.color ? <HiChevronUp className="w-5 h-5" /> : <HiChevronDown className="w-5 h-5" />}
                </button>
                {expandedSections.color && (
                    <div className="space-y-2">
                        {colors.map((color, index) => (
                            <label key={index} className="flex items-center space-x-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="w-4 h-4 me-2 text-primary-yellow border-gray-300 rounded focus:ring-primary-yellow"
                                />
                                <span className="text-gray-700">{color}</span>
                            </label>
                        ))}
                    </div>
                )}
            </div>

            {/* Size Filter */}
            <div className="mb-6">
                <button
                    onClick={() => toggleSection('size')}
                    className="flex items-center justify-between w-full text-left font-bold text-gray-900 mb-3"
                >
                    المقاس
                    {expandedSections.size ? <HiChevronUp className="w-5 h-5" /> : <HiChevronDown className="w-5 h-5" />}
                </button>
                {expandedSections.size && (
                    <div className="space-y-2">
                        {sizes.map((size, index) => (
                            <label key={index} className="flex items-center space-x-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="w-4 h-4 me-2 text-primary-yellow border-gray-300 rounded focus:ring-primary-yellow"
                                />
                                <span className="text-gray-700">{size}</span>
                            </label>
                        ))}
                    </div>
                )}
            </div>

            {/* Opening Method Filter */}
            <div className="mb-6">
                <button
                    onClick={() => toggleSection('openingMethod')}
                    className="flex items-center justify-between w-full text-left font-bold text-gray-900 mb-3"
                >
                    طريقة الفتح
                    {expandedSections.openingMethod ? <HiChevronUp className="w-5 h-5" /> : <HiChevronDown className="w-5 h-5" />}
                </button>
                {expandedSections.openingMethod && (
                    <div className="space-y-2">
                        {openingMethods.map((method, index) => (
                            <label key={index} className="flex items-center space-x-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="w-4 h-4 me-2 text-primary-yellow border-gray-300 rounded focus:ring-primary-yellow"
                                />
                                <span className="text-gray-700">{method}</span>
                            </label>
                        ))}
                    </div>
                )}
            </div>

            {/* Rail Type Filter */}
            <div className="mb-6">
                <button
                    onClick={() => toggleSection('railType')}
                    className="flex items-center justify-between w-full text-left font-bold text-gray-900 mb-3"
                >
                    نوع السكة
                    {expandedSections.railType ? <HiChevronUp className="w-5 h-5" /> : <HiChevronDown className="w-5 h-5" />}
                </button>
                {expandedSections.railType && (
                    <div className="space-y-2">
                        {railTypes.map((type, index) => (
                            <label key={index} className="flex items-center space-x-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="w-4 h-4 me-2 text-primary-yellow border-gray-300 rounded focus:ring-primary-yellow"
                                />
                                <span className="text-gray-700">{type}</span>
                            </label>
                        ))}
                    </div>
                )}
            </div>

            {/* Lining Filter */}
            <div className="mb-6">
                <button
                    onClick={() => toggleSection('lining')}
                    className="flex items-center justify-between w-full text-left font-bold text-gray-900 mb-3"
                >
                    وجود بطانة
                    {expandedSections.lining ? <HiChevronUp className="w-5 h-5" /> : <HiChevronDown className="w-5 h-5" />}
                </button>
                {expandedSections.lining && (
                    <div className="space-y-2">
                        {liningOptions.map((option, index) => (
                            <label key={index} className="flex items-center space-x-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="w-4 h-4 me-2 text-primary-yellow border-gray-300 rounded focus:ring-primary-yellow"
                                />
                                <span className="text-gray-700">{option}</span>
                            </label>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductFilters; 