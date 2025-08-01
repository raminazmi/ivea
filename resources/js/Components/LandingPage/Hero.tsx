import React, { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { FaWhatsapp, FaCouch, FaShieldAlt, FaTruck } from 'react-icons/fa';
import { HiChevronRight, HiChevronLeft } from 'react-icons/hi';

const Hero: React.FC = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const heroImages = [
        {
            src: '/images/hero_ivea.png',
            alt: 'إيفيا - التصميم العصري'
        },
        {
            src: '/images/building1.png',
            alt: 'إيفيا - المباني الحديثة'
        },
        {
            src: '/images/building2.png',
            alt: 'إيفيا - التصميم الفاخر'
        },
        {
            src: '/images/building3.png',
            alt: 'إيفيا - اللمسات النهائية'
        },
        {
            src: '/images/building4.png',
            alt: 'إيفيا - التفاصيل المميزة'
        }
    ];

    const features = [
        {
            icon: <FaCouch className="text-primary-yellow text-lg sm:text-xl md:text-2xl" />,
            title: 'راحة استثنائية',
            description: 'مكان جلوس مربح',
            containerBg: 'bg-white',
            borderColor: 'border-0'
        },
        {
            icon: <FaTruck className="text-primary-yellow text-lg sm:text-xl md:text-2xl" />,
            title: 'شحن مجاني',
            description: 'توصيل بدون تكلفة',
            containerBg: 'bg-white',
            borderColor: 'border-0'
        },
        {
            icon: <FaShieldAlt className="text-primary-yellow text-lg sm:text-xl md:text-2xl" />,
            title: 'مدفوعات آمنة',
            description: 'مدفوعات آمنة',
            containerBg: 'bg-white',
            borderColor: 'border-0'
        }
    ];

    const brands = [
        { name: '3M', image: '/images/3m.png' },
        { name: 'ARMANI/CASA', image: '/images/armani.png' },
        { name: 'York Weave', image: '/images/york.png' },
        { name: 'IKEA', image: '/images/ikea.png' },
        { name: 'SOMFY', image: '/images/somfy.png' },
        { name: 'MISSONI HOME', image: '/images/missoni.png' },
    ];

    const categories = [
        {
            name: 'ستــائر',
            image: '/images/curtain.png',
            subtitle: 'عرض المزيد',
            bgColor: 'bg-[#F5F5F5]'
        },
        {
            name: 'خشبيات',
            image: '/images/door.png',
            subtitle: 'عرض المزيد',
            bgColor: 'bg-[#F5F5F5]'
        },
        {
            name: 'كــنب',
            image: '/images/sofa.png',
            subtitle: 'عرض المزيد',
            bgColor: 'bg-[#F5F5F5]'
        },
        {
            name: 'خــزائن',
            image: '/images/treasury.png',
            subtitle: 'عرض المزيد',
            bgColor: 'bg-[#F5F5F5]'
        }
    ];

    // Auto-slide functionality
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % heroImages.length);
        }, 5000); // Change slide every 5 seconds

        return () => clearInterval(interval);
    }, []);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
    };

    const goToSlide = (index: number) => {
        setCurrentSlide(index);
    };

    return (
        <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
            <div className="container mx-auto px-3 sm:px-4">
                <div className="flex flex-col lg:flex-row-reverse items-center gap-6 sm:gap-8 lg:gap-12 xl:gap-16">
                    {/* Image Slider - Right Side */}
                    <div className="w-full lg:w-1/2 relative">
                        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg w-full" style={{
                            aspectRatio: '1/1.2',
                            maxHeight: '400px',
                            minHeight: '300px'
                        }}>
                            {/* Slides Container */}
                            <div className="relative w-full h-full overflow-hidden">
                                {heroImages.map((image, index) => (
                                    <div
                                        key={index}
                                        className={`absolute inset-0 w-full h-full transition-all duration-700 ease-in-out ${index === currentSlide
                                            ? 'opacity-100 scale-100 translate-x-0'
                                            : 'opacity-0 scale-95 translate-x-4'
                                            }`}
                                    >
                                        <img
                                            src={image.src}
                                            alt={image.alt}
                                            className="w-full h-full object-cover"
                                        />
                                        {/* Overlay for better text readability */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                                    </div>
                                ))}
                            </div>

                            {/* Logo Overlay */}
                            <div className="absolute top-3 sm:top-4 md:top-6 right-3 sm:right-4 md:right-6 bg-[#0D1D25] p-1.5 sm:p-2 md:p-2 rounded-lg z-10">
                                <img
                                    src="/images/logo_white.png"
                                    alt="إيفيا"
                                    className="h-5 sm:h-6 md:h-8 w-auto object-contain"
                                />
                            </div>

                            {/* Navigation Buttons */}
                            <div className="absolute bottom-3 sm:bottom-4 md:bottom-6 left-3 sm:left-4 md:left-6 flex gap-1.5 sm:gap-2 z-10">
                                <button
                                    onClick={prevSlide}
                                    className="bg-white/90 hover:bg-white text-[#0D1D25] p-1 sm:p-1.5 md:p-2 rounded-full shadow-md transition-all duration-300 hover:scale-110 hover:shadow-lg"
                                    title="السابق"
                                >
                                    <HiChevronRight className="text-base sm:text-lg md:text-xl" />
                                </button>
                                <button
                                    onClick={nextSlide}
                                    className="bg-white/90 hover:bg-white text-[#0D1D25] p-1 sm:p-1.5 md:p-2 rounded-full shadow-md transition-all duration-300 hover:scale-110 hover:shadow-lg"
                                    title="التالي"
                                >
                                    <HiChevronLeft className="text-base sm:text-lg md:text-xl" />
                                </button>
                            </div>

                            {/* Slide Indicators */}
                            <div className="absolute bottom-3 sm:bottom-4 md:bottom-6 right-3 sm:right-4 md:right-6 flex gap-1.5 sm:gap-2 z-10">
                                {heroImages.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => goToSlide(index)}
                                        className={`w-2 sm:w-3 h-2 sm:h-3 rounded-full transition-all duration-300 ${index === currentSlide
                                            ? 'bg-white scale-125'
                                            : 'bg-white/50 hover:bg-white/75'
                                            }`}
                                        title={`انتقل إلى الصورة ${index + 1}`}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Text Content - Left Side */}
                    <div className="w-full lg:w-1/2 text-center lg:text-right pr-0 lg:pr-4">
                        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#0D1D25] mb-3 md:mb-4 leading-tight animate-fade-in">
                            الانسجام المثالي..
                        </h1>
                        <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-[#424242] mb-4 sm:mb-6 md:mb-8 font-medium animate-fade-in-delay">
                            راحة وأناقة في كل تفاصيل التصميم
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-6 sm:mb-8 animate-fade-in-delay-2">
                            <span className="text-[#0D1D25] px-3 sm:px-4 md:px-6 py-2 md:py-3 rounded-full transition-all duration-300 hover:bg-opacity-90 text-sm sm:text-base md:text-lg font-medium w-full sm:w-auto text-center border border-[#0D1D25] hover:scale-105 hover:shadow-md">
                                استكشف عروضنا
                            </span>
                            <Link
                                href="#"
                                className="flex items-center justify-center gap-2 text-[#616161] font-medium transition-all duration-300 hover:scale-105"
                            >
                                <FaWhatsapp className="text-2xl sm:text-3xl md:text-4xl text-white bg-[#4CAF50] hover:bg-[#3d8b40] rounded-full p-1 sm:p-1.5 md:p-2 transition-all duration-300 hover:scale-110" />
                                <span className="text-xs sm:text-sm md:text-base">للإستشارة المجانية</span>
                            </Link>
                        </div>
                    </div>
                </div>

                <div className='relative'>
                    {/* Features - Responsive */}
                    <div className="relative mt-6 sm:mt-8 md:mt-12 lg:absolute lg:bottom-[-30px] lg:right-[5%] lg:w-[80%] xl:w-[70%] bg-white shadow rounded-xl md:rounded-full py-2 px-3 sm:px-4 md:px-6 flex flex-col md:flex-row items-center gap-3 sm:gap-4 animate-slide-up">
                        <div className='flex flex-wrap justify-center md:justify-start items-center gap-2 sm:gap-3 md:gap-4 w-full'>
                            {features.map((feature, index) => (
                                <div
                                    key={index}
                                    className={`${feature.containerBg} ${feature.borderColor} rounded-xl sm:rounded-2xl p-2 sm:p-3 md:p-4 text-center transition-all duration-300 flex items-center gap-2 sm:gap-2.5 md:gap-3 hover:scale-105 hover:shadow-lg`}
                                >
                                    <div className={`w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110`}>
                                        {feature.icon}
                                    </div>
                                    <div className='text-start'>
                                        <h4 className="font-bold text-[#212121] text-xs sm:text-sm md:text-base mb-0.5 sm:mb-1">{feature.title}</h4>
                                        <p className="text-xs sm:text-sm text-[#616161]">{feature.description}</p>
                                    </div>
                                    {index < features.length - 1 && (
                                        <div className='h-8 sm:h-10 w-[1px] bg-[#616161] ms-2 sm:ms-3 md:ms-4 hidden md:block'></div>
                                    )}
                                </div>
                            ))}
                        </div>
                        <button className="border border-[2px] border-black bg-white text-[#0D1D25] px-3 sm:px-4 md:px-6 py-1 md:py-2 rounded-full shadow-lg font-medium text-xs sm:text-sm lg:text-base hover:bg-gray-50 transition-all duration-300 whitespace-nowrap mt-2 md:mt-0 hover:scale-105 hover:shadow-xl">
                            عرض المزيد
                        </button>
                    </div>
                </div>

                {/* Brand Logos - Responsive */}
                <div className="mt-24 sm:mt-28 md:mt-32 lg:mt-40 mb-16 sm:mb-20 md:mb-32 lg:mb-40">
                    <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 md:gap-6 lg:gap-8 px-2">
                        {brands.map((brand, index) => (
                            <div
                                key={index}
                                className="flex flex-col items-center opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-110 px-1 py-1"
                            >
                                <div className="bg-white p-1 sm:p-1.5 md:p-2 rounded-lg transition-all duration-300 hover:shadow-lg">
                                    <img
                                        src={brand.image}
                                        alt={brand.name}
                                        className="h-2.5 sm:h-3 md:h-4 lg:h-6 w-auto"
                                        style={{
                                            filter: 'grayscale(100%)',
                                            opacity: 0.8
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Categories - Responsive Grid */}
                <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-16 lg:gap-6 px-2 sm:px-4">
                    {categories.map((category, index) => (
                        <div
                            key={index}
                            className="group relative overflow-visible rounded-xl sm:rounded-2xl transition-all duration-500 cursor-pointer hover:scale-105"
                        >
                            <div className={`${category.bgColor} flex justify-between items-center gap-2 rounded-xl sm:rounded-2xl p-2 pb-1 transition-all duration-300 group-hover:shadow-xl`}>
                                <div className="text-center w-32 sm:w-36 md:w-40 flex flex-col gap-2 sm:gap-3 w-fit text-center">
                                    <h3 className="font-bold text-base sm:text-lg md:text-xl text-[#0D1D25] transition-all duration-300 group-hover:text-[#0D1D25]/80">
                                        {category.name}
                                    </h3>
                                    <p className="text-xs sm:text-sm text-[#616161] mt-1 bg-white rounded-full py-1.5 sm:py-2 px-3 sm:px-4 transition-all duration-300 group-hover:bg-gray-50">
                                        {category.subtitle}
                                    </p>
                                </div>
                                <div className="relative -mt-16 sm:-mt-18 md:-mt-20 -mb-3 sm:-mb-4 -me-2 sm:-me-3 overflow-visible">
                                    <img
                                        src={category.image}
                                        alt={category.name}
                                        className="w-32 sm:w-36 md:w-40 h-[180px] sm:h-[200px] md:h-[220px] object-contain transition-all duration-500 group-hover:scale-110"
                                        style={{ zIndex: 10 }}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Custom CSS for animations */}
            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                
                @keyframes slideUp {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                
                .animate-fade-in {
                    animation: fadeIn 0.8s ease-out;
                }
                
                .animate-fade-in-delay {
                    animation: fadeIn 0.8s ease-out 0.2s both;
                }
                
                .animate-fade-in-delay-2 {
                    animation: fadeIn 0.8s ease-out 0.4s both;
                }
                
                .animate-slide-up {
                    animation: slideUp 0.8s ease-out 0.6s both;
                }
            `}</style>
        </section>
    );
};

export default Hero;