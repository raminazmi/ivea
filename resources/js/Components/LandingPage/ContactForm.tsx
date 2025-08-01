import React, { useState } from 'react';
import { router } from '@inertiajs/react';
import Toast from '@/Components/Common/Toast';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone_country_code: '+966',
    phone_number: '',
    subject: '',
    category: '',
    message: '',
    attachments: [] as File[]
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'error';
    isVisible: boolean;
  }>({
    message: '',
    type: 'success',
    isVisible: false
  });

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type, isVisible: true });
  };

  const hideToast = () => {
    setToast(prev => ({ ...prev, isVisible: false }));
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev: Record<string, string>) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData(prev => ({
        ...prev,
        attachments: Array.from(e.target.files || [])
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    // Create FormData for file upload
    const submitData = new FormData();
    submitData.append('first_name', formData.first_name);
    submitData.append('last_name', formData.last_name);
    submitData.append('email', formData.email);
    submitData.append('phone_country_code', formData.phone_country_code);
    submitData.append('phone_number', formData.phone_number);
    submitData.append('subject', formData.subject);
    submitData.append('category', formData.category);
    submitData.append('message', formData.message);

    // Append files
    formData.attachments.forEach((file) => {
      submitData.append('attachments[]', file);
    });

    // Add CSRF token
    const token = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
    if (token) {
      submitData.append('_token', token);
    }

    router.post('/contact', submitData, {
      onSuccess: () => {
        // Reset form on success
        setFormData({
          first_name: '',
          last_name: '',
          email: '',
          phone_country_code: '+966',
          phone_number: '',
          subject: '',
          category: '',
          message: '',
          attachments: []
        });
        setIsSubmitting(false);
        showToast('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.', 'success');
      },
      onError: (errors) => {
        setErrors(errors);
        setIsSubmitting(false);
        showToast('حدث خطأ أثناء إرسال الرسالة. يرجى المحاولة مرة أخرى.', 'error');
      },
      preserveScroll: true,
      forceFormData: true
    });
  };

  return (
    <>
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={hideToast}
      />
      
    <div className="pt-4 pb-12 px-4 md:px-8 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-right mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-black mb-2">
            أرسل لنا رسالة
          </h2>
          <p className="text-xl text-primary-black">نحن دائما هنا المساعدة</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label htmlFor="first_name" className="block text-right text-primary-black mb-2">
                الاسم الاول
              </label>
              <input
                type="text"
                  id="first_name"
                  name="first_name"
                  value={formData.first_name}
                onChange={handleChange}
                  className={`bg-primary-gray w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-yellow focus:border-transparent ${
                    errors.first_name ? 'border-red-500' : 'border-gray-300'
                  }`}
                required
              />
                {errors.first_name && (
                  <p className="text-red-500 text-sm mt-1 text-right">{errors.first_name}</p>
                )}
            </div>

            <div>
                <label htmlFor="last_name" className="block text-right text-primary-black mb-2">
                الاسم الاخير
              </label>
              <input
                type="text"
                  id="last_name"
                  name="last_name"
                  value={formData.last_name}
                onChange={handleChange}
                  className={`bg-primary-gray w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-yellow focus:border-transparent ${
                    errors.last_name ? 'border-red-500' : 'border-gray-300'
                  }`}
                required
              />
                {errors.last_name && (
                  <p className="text-red-500 text-sm mt-1 text-right">{errors.last_name}</p>
                )}
            </div>

            <div>
              <label htmlFor="email" className="block text-right text-primary-black mb-2">
                البريد الالكتروني
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                  className={`bg-primary-gray w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-yellow focus:border-transparent ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                required
              />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1 text-right">{errors.email}</p>
                )}
            </div>

            <div>
                <label htmlFor="phone_number" className="block text-right text-primary-black mb-2">
                رقم الجوال
              </label>
              <div className="flex">
                <select
                    name="phone_country_code"
                    value={formData.phone_country_code}
                    onChange={handleChange}
                    className="bg-primary-gray p-3 border rounded-l-none rounded-r-md focus:outline-none"
                  dir="ltr"
                    title="اختر رمز الدولة"
                  >
                    <option value="+966">+966</option>
                    <option value="+970">+970</option>
                    <option value="+971">+971</option>
                    <option value="+20">+20</option>
                </select>
                <input
                  type="tel"
                    id="phone_number"
                    name="phone_number"
                    value={formData.phone_number}
                  onChange={handleChange}
                    className={`bg-primary-gray flex-1 p-3 border border-r-0 rounded-l-md focus:outline-none focus:ring-2 focus:ring-primary-yellow focus:border-transparent ${
                      errors.phone_number ? 'border-red-500' : 'border-gray-300'
                    }`}
                  required
                />
                </div>
                {errors.phone_number && (
                  <p className="text-red-500 text-sm mt-1 text-right">{errors.phone_number}</p>
                )}
            </div>

            <div>
              <label htmlFor="subject" className="block text-right text-primary-black mb-2">
                موضوع
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                  className={`bg-primary-gray w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-yellow focus:border-transparent ${
                    errors.subject ? 'border-red-500' : 'border-gray-300'
                  }`}
                required
              />
                {errors.subject && (
                  <p className="text-red-500 text-sm mt-1 text-right">{errors.subject}</p>
                )}
            </div>

            <div>
              <label htmlFor="category" className="block text-right text-primary-black mb-2">
                الفئة
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                  className={`bg-primary-gray w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-yellow focus:border-transparent ${
                    errors.category ? 'border-red-500' : 'border-gray-300'
                  }`}
                required
              >
                <option value="">اختر الفئة</option>
                  <option value="اقتراحات">اقتراحات</option>
                  <option value="استفسار">استفسار</option>
                  <option value="دعم فني">دعم فني</option>
              </select>
                {errors.category && (
                  <p className="text-red-500 text-sm mt-1 text-right">{errors.category}</p>
                )}
              </div>
          </div>

          <div>
            <label htmlFor="message" className="block text-right text-primary-black mb-2">
              كيف يمكننا المساعدة؟
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
                className={`bg-primary-gray w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-yellow focus:border-transparent ${
                  errors.message ? 'border-red-500' : 'border-gray-300'
                }`}
              required
            />
              {errors.message && (
                <p className="text-red-500 text-sm mt-1 text-right">{errors.message}</p>
              )}
          </div>

          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <div className="mb-4">
              <svg
                className="mx-auto h-12 w-12 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
            </div>
            <p className="text-lg font-medium text-primary-black mb-1">رفع المرفقات</p>
            <p className="text-sm text-gray-500 mb-4">فكرة مشروع ، الهوية الوطنية ، صورة شخصية</p>
            <label className="inline-block bg-white border border-gray-300 rounded-md px-4 py-2 cursor-pointer hover:bg-gray-50">
              <span className="text-primary-black">تصفح الملفات</span>
              <input
                type="file"
                className="hidden"
                multiple
                onChange={handleFileChange}
                  id="file-upload"
                  accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
              />
            </label>
              {formData.attachments.length > 0 && (
              <p className="mt-2 text-sm text-gray-600">
                  {formData.attachments.length} ملف(ات) مختار(ة)
              </p>
            )}
              {errors.attachments && (
                <p className="text-red-500 text-sm mt-1">{errors.attachments}</p>
              )}
          </div>

          <div className="pt-4">
            <button
              type="submit"
                className={`w-full md:w-auto bg-primary-yellow hover:bg-yellow-500 text-primary-black font-bold py-3 px-8 rounded-md transition duration-300 ${
                  isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                }`}
                disabled={isSubmitting}
            >
                {isSubmitting ? 'جاري الإرسال...' : 'إرسال الرسالة'}
            </button>
          </div>
        </form>
      </div>
    </div>
    </>
  );
};

export default ContactForm;
