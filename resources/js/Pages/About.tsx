import React from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '@/Components/LandingPage/Layout/AppLayout';
import CoverSection from '@/Components/LandingPage/Layout/CoverSection';
import SectionTitle from '@/Components/SectionTitle';
import ContactUs from '@/Components/LandingPage/ContactUs';

const About: React.FC = () => {
    return (
        <AppLayout>
            <Head title="من نحن" />

            <CoverSection
                imageUrl="/images/who_cover.png"
                title="في إيفيا فنشتر، الجمال يبدأ من التفاصيل."
                socialLinks={{
                    facebook: 'https://facebook.com',
                    twitter: 'https://twitter.com',
                    instagram: 'https://instagram.com',
                    linkedin: 'https://linkedin.com',
                }}
            />
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
                        <div className="flex justify-end">
                            <div className="relative">
                                <img
                                    src="/images/curtain1.png"
                                    alt="ستائر أنيقة"
                                    className="w-full max-w-md max-h-96 rounded-lg shadow-lg"
                                />
                            </div>
                        </div>

                        <div className="text-start col-span-2 mt-10">
                            <SectionTitle
                                text="من نحن:"
                                size="3xl"
                                align="start"
                            />
                            <div className="mt-2 text-lg text-gray-700 leading-relaxed space-y-4">
                                <p>
                                    نحن فريق متخصص في تصميم وتنفيذ الحلول الداخلية عالية الجودة،
                                    نقدم مجموعة متنوعة من الستائر والأثاث والديكورات الخشبية بأعلى معايير الجودة.
                                </p>
                                <p>
                                    نركز على التفاصيل لتحويل المساحات إلى تصاميم فنية تعكس ذوق العميل،
                                    ونلتزم بالاحترافية من التصميم إلى التركيب.
                                </p>
                                <p>
                                    نسعى لخلق بيئات داخلية تجمع بين الجمال والوظائف العملية،
                                    لتوفير تجربة فريدة لعملائنا الكرام.
                                </p>
                            </div>
                        </div>


                    </div>
                </div>
            </section>
            <section className="py-14 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div className="">
                            <div className="mt-8 flex justify-center">
                                <img
                                    src="/images/pepole.png"
                                    alt="فريق العمل"
                                    className="w-full h-auto rounded-lg"
                                />
                            </div>
                            <div className="text-right">
                                <SectionTitle
                                    text="رسالتنا:"
                                    size="2xl"
                                    align="start"
                                />
                                <p className="text-lg text-gray-700 leading-relaxed">
                                    تقديم منتجات وخدمات مفصلة بأعلى معايير التصميم والتنفيذ،
                                    مع التركيز على جودة المواد المستخدمة والدقة في العمل.
                                </p>
                            </div>
                        </div>

                        <div className="">
                            <div className="mt-8 flex justify-center">
                                <img
                                    src="/images/chair.png"
                                    alt="أثاث أنيق"
                                    className="w-full h-auto rounded-lg"
                                />
                            </div>
                            <div className="text-right">
                                <SectionTitle
                                    text="رؤيتنا:"
                                    size="2xl"
                                    align="start"
                                />
                                <p className="text-lg text-gray-700 leading-relaxed">
                                    أن نكون الشريك الأول للعملاء الباحثين عن الجودة والذوق
                                    واللمسة الخاصة في منازلهم ومشاريعهم.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Values Section */}
            <section className="py-14">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <SectionTitle
                            text="قيمنا"
                            size="3xl"
                            align="center"
                        />
                        <div className="mt-2 max-w-4xl mx-auto">
                            <p className="text-lg text-gray-700 leading-relaxed">
                                في إيفيا، نسعى لأن نكون الأفضل في كل ما نقوم به. لهذا الغرض،
                                قمنا بتجميع فريق لا يعتمد فقط على المعرفة والخبرة، بل أيضاً على القيم التي يمتلكونها.
                                لذلك، نولي أهمية كبيرة لتوافق أي عضو جديد في الفريق مع ثقافة الشركة،
                                بالإضافة إلى امتلاك المؤهلات اللازمة.
                            </p>
                        </div>
                    </div>

                    {/* Values Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {/* Transparency */}
                        <div
                            className="relative p-8 rounded-lg text-center h-64 flex flex-col justify-center items-center overflow-hidden"
                            style={{
                                backgroundColor: '#04151C',
                                backgroundImage: 'url(/images/empty_logo_white.png)',
                                backgroundSize: 'contain',
                                backgroundPosition: 'top',
                                backgroundRepeat: 'no-repeat'
                            }}
                        >
                            <h4 className="text-xl font-bold text-white mb-4">الشفافية</h4>
                        </div>

                        {/* Professionalism */}
                        <div
                            className="relative p-8 rounded-lg text-center h-64 flex flex-col justify-center items-center overflow-hidden"
                            style={{
                                backgroundColor: '#DFE6F3',
                                backgroundImage: 'url(/images/empty_logo.png)',
                                backgroundSize: 'contain',
                                backgroundPosition: 'bottom',
                                backgroundRepeat: 'no-repeat'
                            }}
                        >
                            <h4 className="text-xl font-bold text-gray-900 mb-4">الحرفية</h4>
                        </div>

                        {/* Commitment */}
                        <div
                            className="relative p-8 rounded-lg text-center h-64 flex flex-col justify-center items-center overflow-hidden  transform scale-y-[-1]"
                            style={{
                                backgroundColor: '#FFDEB6',
                                backgroundImage: 'url(/images/empty_logo.png)',
                                backgroundSize: 'contain',
                                backgroundPosition: 'bottom',
                                backgroundRepeat: 'no-repeat'
                            }}
                        >
                            <h4 className="transform scale-y-[-1] text-xl font-bold text-gray-900 mb-4">الالتزام</h4>
                        </div>

                        {/* High Taste */}
                        <div
                            className="relative p-8 rounded-lg text-center h-64 flex flex-col justify-center items-center overflow-hidden"
                            style={{
                                backgroundColor: '#F5ECE0',
                                backgroundImage: 'url(/images/empty_logo.png)',
                                backgroundSize: 'contain',
                                backgroundPosition: 'bottom',
                                backgroundRepeat: 'no-repeat'
                            }}
                        >
                            <h4 className="text-xl font-bold text-gray-900 mb-4">الذوق العالي</h4>
                        </div>
                    </div>
                </div>
            </section>
            <ContactUs />
        </AppLayout>
    );
};

export default About; 