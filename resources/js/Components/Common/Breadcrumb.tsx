import React from 'react';
import { Link } from '@inertiajs/react';

interface BreadcrumbItem {
    label: string;
    href?: string;
}

interface BreadcrumbProps {
    items: BreadcrumbItem[];
    className?: string;
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items, className = '' }) => {
    return (
        <nav className={`${className}`} aria-label="breadcrumb">
            <ol className="flex items-center space-x-2 rtl:space-x-reverse">
                {items.map((item, index) => (
                    <li key={index} className="flex items-center">
                        {index > 0 && (
                            <span className="mx-2 text-gray-400">/</span>
                        )}
                        {index === items.length - 1 ? (
                            <span className="text-gray-400">{item.label}</span>
                        ) : item.href ? (
                            <Link
                                href={item.href}
                                className="text-primary-black hover:text-primary-yellow transition-colors"
                            >
                                {item.label}
                            </Link>
                        ) : (
                            <span className="text-primary-black">{item.label}</span>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    );
};

export default Breadcrumb;
