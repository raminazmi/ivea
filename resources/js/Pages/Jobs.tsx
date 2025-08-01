import React, { useState } from 'react';
import { router } from '@inertiajs/react';
import AppLayout from '@/Components/LandingPage/Layout/AppLayout';
import CoverSection from '@/Components/LandingPage/Layout/CoverSection';
import Breadcrumb from '@/Components/Common/Breadcrumb';
import JobCard from '@/Components/Jobs/JobCard';
import CategoryTabs from '@/Components/Jobs/CategoryTabs';

interface Job {
  id: number;
  title: string;
  description: string;
  type: 'full-time' | 'part-time' | 'contract';
  category: string;
  location?: string;
  salary_range?: string;
  status: 'active' | 'inactive' | 'closed';
  created_at: string;
  updated_at: string;
}

interface JobsProps {
  jobs: Job[];
  categories: string[];
}

const Jobs: React.FC<JobsProps> = ({ jobs, categories }) => {
  const [activeCategory, setActiveCategory] = useState('الكل');
  const [currentPage, setCurrentPage] = useState(1);

  // إضافة "الكل" للفئات إذا لم تكن موجودة
  const allCategories = ['الكل', ...categories];

  // تصفية الوظائف حسب الفئة
  const filteredJobs = activeCategory === 'الكل' 
    ? jobs 
    : jobs.filter(job => job.category === activeCategory);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setCurrentPage(1); // إعادة تعيين الصفحة عند تغيير الفئة
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleApply = (jobId: number) => {
    // يمكن إضافة منطق التقديم هنا
    console.log('التقديم على الوظيفة:', jobId);
    // يمكن إضافة modal للتقديم أو الانتقال لصفحة التقديم
  };

  return (
    <AppLayout>
      <CoverSection
        imageUrl="/images/cv_cover.png"
        title="اعمل معنا:"
        subtitle="نقدم لكم الدعم ونضع معاً خطة تنفيذ لتحقيق النجاح، لأن شراكتنا طريق للتميز"
        description=""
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
            { label: 'التوظيف' }
          ]}
        />
      </div>

      <div className="px-4 md:px-8 lg:px-16 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Category Tabs - Centered */}
          <CategoryTabs
            categories={allCategories}
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange}
          />

          {/* Job Cards Grid - 4x2 Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <JobCard
                  key={job.id}
                  title={job.title}
                  description={job.description}
                  type={job.type}
                  category={job.category}
                  onApply={() => handleApply(job.id)}
                />
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-500 text-lg">لا توجد وظائف متاحة في هذه الفئة حالياً</p>
              </div>
            )}
          </div>

          {/* Simple Pagination - يمكن إضافة مكون Pagination لاحقاً */}
          {filteredJobs.length > 0 && (
            <div className="flex justify-center items-center space-x-2 rtl:space-x-reverse mt-12">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`p-2 rounded-md transition-colors ${
                  currentPage === 1
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'text-gray-600 hover:text-primary-yellow'
                }`}
              >
                ‹
              </button>
              
              <span className="px-3 py-2 text-gray-600">12 ... 3 2 1</span>
              
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === 12}
                className={`p-2 rounded-md transition-colors ${
                  currentPage === 12
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'text-gray-600 hover:text-primary-yellow'
                }`}
              >
                ›
              </button>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default Jobs;
