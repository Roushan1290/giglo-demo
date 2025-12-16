import React from 'react';
import Link from 'next/link';
import {
    Sparkles,
    Wrench,
    Zap,
    Paintbrush,
    Hammer,
    Settings,
    Bug,
    Leaf,
    Package,

    Scissors,
    BookOpen,
    MoreHorizontal
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { SERVICE_CATEGORIES } from '@/constants';

const iconMap: Record<string, any> = {
    Sparkles,
    Wrench,
    Zap,
    Paintbrush,
    Hammer,
    Settings,
    Bug,
    Leaf,
    Package,

    Scissors,
    BookOpen,
    MoreHorizontal,
};

export const ServiceCategories: React.FC = () => {
    return (
        <section className="py-20 bg-white">
            <div className="container-custom">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-black text-neutral-800 mb-4">
                        Popular Services
                    </h2>
                    <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                        From household chores to professional services, find the right worker for any task
                    </p>
                </div>

                {/* Categories Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {SERVICE_CATEGORIES.map((category, index) => {
                        const Icon = iconMap[category.icon];

                        return (
                            <Link
                                key={category.id}
                                href={`/find-workers?category=${category.id}`}
                            >
                                <Card
                                    hover
                                    className="text-center cursor-pointer group animate-scale-in"
                                    style={{ animationDelay: `${index * 50}ms` }}
                                >
                                    {/* Icon */}
                                    <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary-500 to-primary-400 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                        <Icon className="w-8 h-8 text-white" />
                                    </div>

                                    {/* Title */}
                                    <h3 className="font-bold text-neutral-800 mb-2 group-hover:text-primary-500 transition-colors">
                                        {category.name}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-sm text-neutral-600 mb-3 line-clamp-2">
                                        {category.description}
                                    </p>

                                    {/* Price */}
                                    <div className="text-xs text-neutral-500">
                                        From ₹{category.averageRate}/hr
                                    </div>
                                </Card>
                            </Link>
                        );
                    })}
                </div>

                {/* CTA */}
                <div className="text-center mt-12">
                    <Link
                        href="/find-workers"
                        className="inline-flex items-center text-primary-500 hover:text-primary-600 font-semibold text-lg group"
                    >
                        View All Services
                        <svg
                            className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
};
