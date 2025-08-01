import AppLayout from '@/Components/LandingPage/Layout/AppLayout';
import ContactForm from '@/Components/LandingPage/ContactForm';
import CoverSection from '@/Components/LandingPage/Layout/CoverSection';
import Breadcrumb from '@/Components/Common/Breadcrumb';

const Contact = () => {
    return (
        <AppLayout>
            <CoverSection
                imageUrl="/images/contact_cover.png"
                title="اتصل بنا:"
                subtitle="أرسل لنا رسالة، نحن دائما هنا المساعدة"
                description="للاستفسارات عبر البريد الإلكتروني"
                socialLinks={{
                    facebook: 'https://facebook.com',
                    twitter: 'https://twitter.com',
                    instagram: 'https://instagram.com',
                    linkedin: 'https://linkedin.com',
                }}
            />
            <div className="px-4 md:px-16 lg:px-18 pt-10">
                <Breadcrumb
                    items={[
                        { label: 'الرئيسية', href: '/' },
                        { label: 'تواصل معنا' }
                    ]}
                />
            </div>
            <ContactForm />
        </AppLayout>
    );
};

export default Contact;