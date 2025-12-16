import React from 'react';
import { Shield, CheckCircle, Star, Clock } from 'lucide-react';
import { Card } from '@/components/ui/Card';

export const TrustSection: React.FC = () => {
    const features = [
        {
            icon: Shield,
            title: 'Verified Workers',
            description: 'Every worker is identity-verified through Aadhaar eKYC and DigiLocker',
            color: 'from-blue-500 to-blue-600',
        },
        {
            icon: CheckCircle,
            title: 'Skill Badges',
            description: 'AI-powered skill verification ensures you get qualified professionals',
            color: 'from-green-500 to-green-600',
        },
        {
            icon: Star,
            title: 'Ratings & Reviews',
            description: 'Transparent feedback system helps you make informed decisions',
            color: 'from-yellow-500 to-yellow-600',
        },
        {
            icon: Clock,
            title: 'Instant Matching',
            description: 'Get matched with nearby workers in minutes, not hours or days',
            color: 'from-purple-500 to-purple-600',
        },
    ];

    return (
        <section className="py-20 bg-gradient-to-b from-neutral-50 to-white">
            <div className="container-custom">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-black text-neutral-800 mb-4">
                        Built on Trust & Safety
                    </h2>
                    <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                        Your safety and satisfaction are our top priorities
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <Card
                            key={feature.title}
                            className="text-center animate-slide-up"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                                <feature.icon className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="font-bold text-lg text-neutral-800 mb-2">
                                {feature.title}
                            </h3>
                            <p className="text-neutral-600 text-sm leading-relaxed">
                                {feature.description}
                            </p>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};
