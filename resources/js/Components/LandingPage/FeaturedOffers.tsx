import React from 'react';
import { Link } from '@inertiajs/react';

const FeaturedOffers: React.FC = () => {
    return (
        <section className="py-12 md:py-16 bg-peach1">
            <div className="container mx-auto px-4 md:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12">
                    {/* العنوان والوصف */}
                    <div className="text-center lg:text-start w-full lg:w-1/2 mb-8 lg:mb-0">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#0D1D25] mb-3 md:mb-4">
                            عــــرض اليوم
                        </h2>
                        <p className="text-base md:text-lg text-[#424242] max-w-2xl mx-auto lg:mx-0">
                            اطلع على عروضنا اليومية التي تجمع بين خصومات كبيرة على منتجات المنزل. العروض قد تتغير يوميا، فلا تفوت الفرصة :)
                        </p>
                        <div className='mt-6 flex justify-center lg:justify-start'>
                            <Link
                                href="#"
                                className="bg-primary-yellow text-black border border-black border-[1px] py-2 px-6 rounded-full text-base md:text-lg font-bold hover:bg-[#ffd54f] transition-colors inline-flex items-center"
                            >
                                افتح المتجر
                            </Link>
                        </div>
                    </div>

                    {/* بطاقات العروض */}
                    <div className="w-full lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                        <div className="relative rounded-3xl overflow-hidden bg-light-blue shadow-lg flex">
                            <div className='flex flex-col justify-between gap-10 py-6 ps-10 pe-2'>
                                <div className='w-12 h-12 bg-primary-yellow rounded-full flex justify-center items-center'>
                                    <span className='tex-xl font-bold'>15%</span>
                                </div>
                                <div><p className='font-bold text-xl'>خـــزائن</p></div>
                            </div>
                            <div className="flex-grow flex items-center justify-center">
                                <img
                                    src="/images/treasury.png"
                                    alt="خزانة"
                                    className="w-full object-contain transition-transform duration-500 hover:scale-105"
                                />
                            </div>
                        </div>

                        <div className="relative rounded-3xl overflow-hidden bg-peach shadow-lg flex">
                            <div className='flex flex-col justify-between gap-10 py-6 ps-10 pe-2'>
                                <div className='w-12 h-12 bg-primary-yellow rounded-full flex justify-center items-center'>
                                    <span className='tex-xl font-bold'>30%</span>
                                </div>
                                <div><p className='font-bold text-xl'>ستـــائر</p></div>
                            </div>
                            <div className="flex-grow flex items-center justify-center">
                                <img
                                    src="/images/curtain.png"
                                    alt="خزانة"
                                    className="w-full object-contain transition-transform duration-500 hover:scale-105"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeaturedOffers;