import React from 'react';
import { FileText, Users, CheckCircle, Star } from 'lucide-react';

export const HowItWorks: React.FC = () => {
    const steps = [
        {
            number: '1',
            title: 'Post a Task',
            description: 'Describe the help you need — cleaning, repair, electrical work, or any daily task.',
            icon: FileText,
            color: 'from-blue-500 to-blue-600',
        },
        {
            number: '2',
            title: 'Get Matched',
            description: 'Giglo instantly alerts nearby verified workers who can help.',
            icon: Users,
            color: 'from-green-500 to-green-600',
        },
        {
            number: '3',
            title: 'Choose Your Helper',
            description: 'Compare skill badges, ratings and prices. Pick the best match for you.',
            icon: CheckCircle,
            color: 'from-orange-500 to-orange-600',
        },
        {
            number: '4',
            title: 'Get Work Done',
            description: 'Fast, affordable and reliable. Rate your experience and help build trust.',
            icon: Star,
            color: 'from-purple-500 to-purple-600',
        },
    ];

    return (
        <section id="how-it-works" className="py-20 bg-gradient-to-b from-white to-neutral-50">
            <div className="container-custom">
                {/* Section Header */}
                <div className="text-center mb-16 animate-fade-in">
                    <h2 className="text-4xl md:text-5xl font-black text-neutral-800 mb-4">
                        How Giglo Works
                    </h2>
                    <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                        Four simple steps to get the help you need
                    </p>
                </div>

                {/* Steps Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <div
                            key={step.number}
                            className="relative group animate-slide-up"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            {/* Connector Line (hidden on mobile and last item) */}
                            {index < steps.length - 1 && (
                                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-primary-300 to-transparent -z-10" />
                            )}

                            <div className="glass-card text-center h-full hover:scale-105 transition-transform duration-300">
                                {/* Number Badge */}
                                <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${step.color} rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg`}>
                                    {step.number}
                                </div>

                                {/* Icon */}
                                <div className="mb-4 flex justify-center">
                                    <step.icon className="w-12 h-12 text-primary-500" />
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-bold text-neutral-800 mb-3">
                                    {step.title}
                                </h3>
                                <p className="text-neutral-600 leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
