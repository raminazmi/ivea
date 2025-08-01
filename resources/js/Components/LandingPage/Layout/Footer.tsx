// src/Components/Footer.tsx
import React from 'react';
import { Link } from '@inertiajs/react';
import { FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa';

const Footer: React.FC = () => {
    return (
        <footer className="bg-primary-black text-white py-12">
            <div className="container mx-auto px-4">
                {/* Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                    {/* Logo and Description */}
                    <div className="space-y-4">
                        <img
                            src="/images/logo_white.png"
                            alt="ايفيا"
                            className="h-12 w-auto"
                        />
                        <p className="text-gray-300 text-sm leading-relaxed">
                            خبراؤنا يمكنهم تقديم رؤى قيمة ومساعدتك في تحديد العقارات.
                        </p>
                        <div className="flex space-x-4 space-x-reverse">
                            <a href="#" className="text-white hover:text-yellow-400 transition">
                                <FaInstagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-white hover:text-yellow-400 transition">
                                <FaFacebookF className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-white hover:text-yellow-400 transition">
                                <FaYoutube className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Main Links */}
                    <div>
                        <h3 className="text-lg font-bold mb-4">الرئيسية</h3>
                        <ul className="space-y-3">
                            <li><Link href="#" className="text-gray-300 hover:text-yellow-400 transition">تعرف علينا</Link></li>
                            <li><Link href="#" className="text-gray-300 hover:text-yellow-400 transition">خدماتنا</Link></li>
                            <li><Link href="#" className="text-gray-300 hover:text-yellow-400 transition">المدونة</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-lg font-bold mb-4">تواصل معنا</h3>
                        <div className="space-y-3 text-gray-300">
                            <p>info@thabethejazi.com</p>
                            <p>+966 66666666</p>
                        </div>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-lg font-bold mb-4">النشرة البردية</h3>
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="البريد الإلكتروني"
                                className="w-full bg-transparent border border-white rounded-full py-3 px-4 ps-[90px] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                            />
                            <button className="absolute right-3 top-3 bg-yellow-500 hover:bg-yellow-600 text-white px-3 rounded-full transition-colors">
                                اشتراك
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-gray-700 pt-6">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <div className="text-gray-400 text-sm mb-4 md:mb-0">
                            <Link href="#" className="hover:text-yellow-400 transition">
                                الشروط والأحكام
                            </Link>
                        </div>
                        <div className="text-gray-400 text-sm">
                            2025 ايفيا. جميع الحقوق محفوظة.
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;