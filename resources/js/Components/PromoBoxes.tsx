// src/Components/PromoBoxes.tsx
import React from 'react';

const PromoBoxes: React.FC = () => {
    const boxes = [
        {
            title: 'عرض اليوم',
            bgColor: 'bg-primary-yellow'
        },
        {
            title: 'استعد فصل الصيف',
            bgColor: 'bg-light-blue'
        },
        {
            title: 'تضميمنا الجديدة',
            bgColor: 'bg-peach'
        },
        {
            title: 'قائمة الشاريع',
            bgColor: 'bg-primary-yellow'
        },
    ];

    return (
        <section className="py-12 bg-white">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {boxes.map((box, index) => (
                        <div
                            key={index}
                            className={`${box.bgColor} rounded-xl p-8 text-center h-40 flex items-center justify-center`}
                        >
                            <h3 className="text-xl font-bold text-primary-black">{box.title}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PromoBoxes;