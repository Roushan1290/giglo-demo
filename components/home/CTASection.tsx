import React from 'react';
import Link from 'next/link';
import { ArrowRight, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const CTASection: React.FC = () => {
    return (
        <section className="py-20 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 overflow-hidden opacity-30">
                <div className="absolute w-96 h-96 bg-primary-500 rounded-full blur-3xl -top-20 -left-20" />
                <div className="absolute w-96 h-96 bg-primary-400 rounded-full blur-3xl -bottom-20 -right-20" />
            </div>

            <div className="container-custom relative z-10">
                <div className="max-w-4xl mx-auto text-center space-y-8">
                    <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
                        Ready to Get Started?
                    </h2>
                    <p className="text-xl text-neutral-300">
                        Join thousands of satisfied customers finding reliable workers every day
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                        <Link href="/post-task">
                            <Button variant="primary" size="lg" className="w-full sm:w-auto">
                                Post Your First Task
                                <ArrowRight className="w-5 h-5 ml-2" />
                            </Button>
                        </Link>
                        <Link href="/find-workers">
                            <Button variant="ghost" size="lg" className="w-full sm:w-auto text-white border-white hover:bg-white hover:text-neutral-800">
                                Browse Workers
                            </Button>
                        </Link>
                    </div>

                    {/* App Download Section */}
                    <div className="pt-12 border-t border-white/10">
                        <div className="flex items-center justify-center space-x-2 mb-4">
                            <Smartphone className="w-5 h-5 text-primary-400" />
                            <p className="text-neutral-300">Download our mobile app</p>
                        </div>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <a
                                href="#"
                                className="inline-flex items-center px-6 py-3 bg-black text-white rounded-lg hover:bg-neutral-800 transition-colors"
                            >
                                <svg className="w-6 h-6 mr-2" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                                </svg>
                                <div className="text-left">
                                    <div className="text-xs">Download on the</div>
                                    <div className="text-sm font-semibold">App Store</div>
                                </div>
                            </a>
                            <a
                                href="#"
                                className="inline-flex items-center px-6 py-3 bg-black text-white rounded-lg hover:bg-neutral-800 transition-colors"
                            >
                                <svg className="w-6 h-6 mr-2" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                                </svg>
                                <div className="text-left">
                                    <div className="text-xs">GET IT ON</div>
                                    <div className="text-sm font-semibold">Google Play</div>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
