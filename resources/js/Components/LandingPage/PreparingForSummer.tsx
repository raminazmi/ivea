import React from 'react';
import { Link } from '@inertiajs/react';

const PreparingForSummer: React.FC = () => {
    return (
        <section className="py-12 md:py-20 relative overflow-hidden">
            {/* Yellow background shape - Responsive */}
            <div className="absolute top-1/2 left-0 w-full h-[80%] -translate-y-1/2 -z-10"></div>

            <div className="container mx-auto px-4 relative">
                <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-8 md:gap-12">
                    {/* Text Content - Right Side */}
                    <div className="w-full md:w-[45%] text-center md:text-right">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-black mb-4 md:mb-6 leading-tight">
                            استعد لفصل الصيف
                        </h2>
                        <p className="text-base md:text-lg text-[#424242] mb-6 md:mb-8 max-w-xl mx-auto md:mx-0">
                            استمتع بالدفء مع أحبائك على الأرائك الفاخرة لدينا، وانعم باحتضان الأقمشة الجاهزة لفصل الشتاء. استمتع بأجواء الموسم مع أثاث غرفة معيشة أنيق وجذاب.
                        </p>
                        <Link
                            href="#"
                            className="inline-block bg-primary-yellow text-black border border-black border-[1px] py-2 px-6 md:px-8 rounded-full text-base md:text-lg font-bold hover:bg-[#ffd54f] transition-colors"
                        >
                            تسوق الآن
                        </Link>
                    </div>
                    {/* Images Grid - Left Side */}
                    <div className="w-full md:w-[45%] relative mt-8 md:mt-0">
                        {/* Yellow background shape - Maintained size on desktop */}
                        <div className="absolute left-0 md:left-2 bottom-0 w-[80px] h-[80px] md:w-[100px] md:h-[100px] bg-primary-yellow -z-10 rounded-2xl"></div>

                        <div className="gap-4 md:gap-6 relative z-10 flex justify-center">
                            {/* First Image - Maintained design */}
                            <div className="w-1/2 max-w-[140px] md:max-w-[160px] relative group overflow-hidden bg-white rounded-2xl shadow-lg h-48 md:h-64 flex items-center justify-center md:mt-8">
                                <div className="relative z-10 flex items-center justify-center">
                                    <img
                                        src="/images/shadow1.png"
                                        alt="أثاث صيفي"
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                </div>
                            </div>

                            {/* Second Image - Maintained design */}
                            <div className="w-1/2 relative group overflow-hidden bg-white rounded-2xl shadow-lg h-48 md:h-64 flex items-center justify-center">
                                <div className="relative z-10 w-full h-full flex items-center justify-center">
                                    <img
                                        src="/images/shadow2.png"
                                        alt="أثاث صيفي"
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PreparingForSummer;