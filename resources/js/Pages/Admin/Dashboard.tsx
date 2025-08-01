import React from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import {
    FaBriefcase,
    FaUsers,
    FaEnvelope,
    FaChartLine,
    FaEye,
    FaPlus,
    FaCheckCircle,
    FaClock
} from 'react-icons/fa';

interface DashboardProps {
    stats: {
        totalJobs: number;
        totalApplications: number;
        totalContacts: number;
        activeJobs: number;
        totalProducts: number;
        totalCategories: number;
        activeProducts: number;
        activeCategories: number;
    };
    recentJobs: Array<{
        id: number;
        title: string;
        category: string;
        status: string;
        created_at: string;
    }>;
    recentApplications: Array<{
        id: number;
        first_name: string;
        last_name: string;
        job_title: string;
        status: string;
        created_at: string;
    }>;
    recentProducts: Array<{
        id: number;
        name: string;
        brand: string;
        price: number;
        status: string;
        created_at: string;
    }>;
    user?: {
        id: number;
        name: string;
        email: string;
    };
}

const Dashboard: React.FC<DashboardProps> = ({ stats, recentJobs, recentApplications, recentProducts, user }) => {
    const statCards = [
        {
            title: 'إجمالي المنتجات',
            value: stats.totalProducts,
            icon: FaBriefcase,
            color: 'bg-blue-500',
            textColor: 'text-blue-500'
        },
        {
            title: 'المنتجات النشطة',
            value: stats.activeProducts,
            icon: FaUsers,
            color: 'bg-green-500',
            textColor: 'text-green-500'
        },
        {
            title: 'إجمالي الفئات',
            value: stats.totalCategories,
            icon: FaEnvelope,
            color: 'bg-yellow-500',
            textColor: 'text-yellow-500'
        },
        {
            title: 'الفئات النشطة',
            value: stats.activeCategories,
            icon: FaChartLine,
            color: 'bg-purple-500',
            textColor: 'text-purple-500'
        }
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'active':
                return 'bg-green-100 text-green-800';
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'closed':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusText = (status: string) => {
        switch (status) {
            case 'active':
                return 'نشط';
            case 'pending':
                return 'في الانتظار';
            case 'closed':
                return 'مغلق';
            default:
                return status;
        }
    };

    return (
        <AdminLayout title="لوحة التحكم" user={user}>
            <div className="space-y-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {statCards.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                                        <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                                    </div>
                                    <div className={`p-3 rounded-full ${stat.color} bg-opacity-10`}>
                                        <Icon className={`w-6 h-6 ${stat.textColor}`} />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">إجراءات سريعة</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <a
                            href="/admin/products/create"
                            className="flex items-center p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors duration-200"
                        >
                            <FaPlus className="w-5 h-5 text-blue-500 ml-3" />
                            <span className="font-medium text-blue-700">إضافة منتج جديد</span>
                        </a>
                        <a
                            href="/admin/categories/create"
                            className="flex items-center p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors duration-200"
                        >
                            <FaPlus className="w-5 h-5 text-green-500 ml-3" />
                            <span className="font-medium text-green-700">إضافة فئة جديدة</span>
                        </a>
                        <a
                            href="/admin/jobs/create"
                            className="flex items-center p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors duration-200"
                        >
                            <FaPlus className="w-5 h-5 text-purple-500 ml-3" />
                            <span className="font-medium text-purple-700">إضافة وظيفة جديدة</span>
                        </a>
                        <a
                            href="/admin/contacts"
                            className="flex items-center p-4 bg-yellow-50 rounded-lg hover:bg-yellow-100 transition-colors duration-200"
                        >
                            <FaEnvelope className="w-5 h-5 text-yellow-500 ml-3" />
                            <span className="font-medium text-yellow-700">قراءة الرسائل</span>
                        </a>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Recent Jobs */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                        <div className="p-6 border-b border-gray-200">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-semibold text-gray-900">أحدث الوظائف</h3>
                                <a href="/admin/jobs" className="text-sm text-primary-yellow hover:text-yellow-600 font-medium">
                                    عرض الكل
                                </a>
                            </div>
                        </div>
                        <div className="p-6">
                            {recentJobs.length > 0 ? (
                                <div className="space-y-4">
                                    {recentJobs.map((job) => (
                                        <div key={job.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                            <div className="flex-1">
                                                <h4 className="font-medium text-gray-900">{job.title}</h4>
                                                <p className="text-sm text-gray-600">{job.category}</p>
                                            </div>
                                            <div className="flex items-center space-x-3 rtl:space-x-reverse">
                                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(job.status)}`}>
                                                    {getStatusText(job.status)}
                                                </span>
                                                <span className="text-xs text-gray-500">
                                                    {new Date(job.created_at).toLocaleDateString('ar-SA')}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-8">
                                    <FaBriefcase className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                                    <p className="text-gray-500">لا توجد وظائف حديثة</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Recent Applications */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                        <div className="p-6 border-b border-gray-200">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-semibold text-gray-900">أحدث التقديمات</h3>
                                <a href="/admin/applications" className="text-sm text-primary-yellow hover:text-yellow-600 font-medium">
                                    عرض الكل
                                </a>
                            </div>
                        </div>
                        <div className="p-6">
                            {recentApplications.length > 0 ? (
                                <div className="space-y-4">
                                    {recentApplications.map((application) => (
                                        <div key={application.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                            <div className="flex-1">
                                                <h4 className="font-medium text-gray-900">
                                                    {application.first_name} {application.last_name}
                                                </h4>
                                                <p className="text-sm text-gray-600">{application.job_title}</p>
                                            </div>
                                            <div className="flex items-center space-x-3 rtl:space-x-reverse">
                                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(application.status)}`}>
                                                    {getStatusText(application.status)}
                                                </span>
                                                <span className="text-xs text-gray-500">
                                                    {new Date(application.created_at).toLocaleDateString('ar-SA')}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-8">
                                    <FaUsers className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                                    <p className="text-gray-500">لا توجد تقديمات حديثة</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Recent Products */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                        <div className="p-6 border-b border-gray-200">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-semibold text-gray-900">أحدث المنتجات</h3>
                                <a href="/admin/products" className="text-sm text-primary-yellow hover:text-yellow-600 font-medium">
                                    عرض الكل
                                </a>
                            </div>
                        </div>
                        <div className="p-6">
                            {recentProducts && recentProducts.length > 0 ? (
                                <div className="space-y-4">
                                    {recentProducts.map((product) => (
                                        <div key={product.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                            <div className="flex-1">
                                                <h4 className="font-medium text-gray-900">{product.name}</h4>
                                                <p className="text-sm text-gray-600">{product.brand} - {product.price} ريال</p>
                                            </div>
                                            <div className="flex items-center space-x-3 rtl:space-x-reverse">
                                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(product.status)}`}>
                                                    {getStatusText(product.status)}
                                                </span>
                                                <span className="text-xs text-gray-500">
                                                    {new Date(product.created_at).toLocaleDateString('ar-SA')}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-8">
                                    <FaBriefcase className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                                    <p className="text-gray-500">لا توجد منتجات حديثة</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default Dashboard; 