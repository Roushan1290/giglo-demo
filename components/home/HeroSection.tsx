import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const HeroSection: React.FC = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900">
            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute w-96 h-96 bg-primary-500 rounded-full blur-3xl opacity-20 -top-20 -left-20 animate-float" />
                <div className="absolute w-96 h-96 bg-primary-400 rounded-full blur-3xl opacity-20 -bottom-20 -right-20 animate-float" style={{ animationDelay: '1s' }} />
                <div className="absolute w-64 h-64 bg-primary-600 rounded-full blur-3xl opacity-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-float" style={{ animationDelay: '2s' }} />
            </div>

            {/* Content */}
            <div className="relative z-10 container-custom py-20 text-center">
                <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
                    {/* Badge */}
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                        <Sparkles className="w-4 h-4 text-primary-400" />
                        <span className="text-white text-sm font-medium">India's Hyperlocal Gig Marketplace</span>
                    </div>

                    {/* Main Heading */}
                    <h1 className="text-5xl md:text-7xl font-black text-white leading-tight">
                        Find Local Workers
                        <br />
                        <span className="gradient-text">In Minutes</span>
                    </h1>

                    {/* Subheading */}
                    <p className="text-xl md:text-2xl text-neutral-300 max-w-2xl mx-auto">
                        Connect with verified local workers for everyday services. Fast, affordable, and reliable.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                        <Link href="/post-task">
                            <Button variant="primary" size="lg" className="w-full sm:w-auto">
                                Post a Task
                                <ArrowRight className="w-5 h-5 ml-2" />
                            </Button>
                        </Link>
                        <Link href="/find-workers">
                            <Button variant="ghost" size="lg" className="w-full sm:w-auto text-white border-white hover:bg-white hover:text-neutral-800">
                                Find Workers
                            </Button>
                        </Link>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-8 pt-12 max-w-2xl mx-auto">
                        <div className="text-center">
                            <div className="text-3xl md:text-4xl font-bold text-white mb-2">10K+</div>
                            <div className="text-neutral-400 text-sm">Verified Workers</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl md:text-4xl font-bold text-white mb-2">50K+</div>
                            <div className="text-neutral-400 text-sm">Tasks Completed</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl md:text-4xl font-bold text-white mb-2">4.8★</div>
                            <div className="text-neutral-400 text-sm">Average Rating</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
                    <div className="w-1 h-3 bg-white/50 rounded-full" />
                </div>
            </div>
        </section>
    );
};
