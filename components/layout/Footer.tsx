import React from 'react';
import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { APP_NAME, CONTACT_EMAIL, CONTACT_PHONE, SOCIAL_LINKS } from '@/constants';

export const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-neutral-900 text-white pt-16 pb-8">
            <div className="container-custom">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center space-x-2 mb-4">
                            <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                                <span className="text-white font-bold text-xl">G</span>
                            </div>
                            <span className="text-2xl font-bold">
                                gig<span className="text-primary-400">lo</span>
                            </span>
                        </div>
                        <p className="text-neutral-400 text-sm mb-4">
                            Your hyperlocal gig marketplace. Connecting verified workers with customers for everyday services.
                        </p>
                        <div className="flex space-x-4">
                            <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-primary-400 transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href={SOCIAL_LINKS.twitter} target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-primary-400 transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-primary-400 transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-primary-400 transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><Link href="/" className="text-neutral-400 hover:text-primary-400 transition-colors">Home</Link></li>
                            <li><Link href="/find-workers" className="text-neutral-400 hover:text-primary-400 transition-colors">Find Workers</Link></li>
                            <li><Link href="/post-task" className="text-neutral-400 hover:text-primary-400 transition-colors">Post a Task</Link></li>
                            <li><Link href="/dashboard" className="text-neutral-400 hover:text-primary-400 transition-colors">Dashboard</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="font-semibold text-lg mb-4">Popular Services</h3>
                        <ul className="space-y-2">
                            <li><Link href="/find-workers?category=cleaning" className="text-neutral-400 hover:text-primary-400 transition-colors">House Cleaning</Link></li>
                            <li><Link href="/find-workers?category=plumbing" className="text-neutral-400 hover:text-primary-400 transition-colors">Plumbing</Link></li>
                            <li><Link href="/find-workers?category=electrical" className="text-neutral-400 hover:text-primary-400 transition-colors">Electrical Work</Link></li>
                            <li><Link href="/find-workers?category=painting" className="text-neutral-400 hover:text-primary-400 transition-colors">Painting</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
                        <ul className="space-y-3">
                            <li className="flex items-start space-x-2">
                                <Mail className="w-5 h-5 text-primary-400 mt-0.5" />
                                <a href={`mailto:${CONTACT_EMAIL}`} className="text-neutral-400 hover:text-primary-400 transition-colors">
                                    {CONTACT_EMAIL}
                                </a>
                            </li>
                            <li className="flex items-start space-x-2">
                                <Phone className="w-5 h-5 text-primary-400 mt-0.5" />
                                <a href={`tel:${CONTACT_PHONE}`} className="text-neutral-400 hover:text-primary-400 transition-colors">
                                    {CONTACT_PHONE}
                                </a>
                            </li>
                            <li className="flex items-start space-x-2">
                                <MapPin className="w-5 h-5 text-primary-400 mt-0.5" />
                                <span className="text-neutral-400">
                                    Serving across India
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-neutral-800 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                        <p className="text-neutral-400 text-sm">
                            © {currentYear} {APP_NAME}. All rights reserved.
                        </p>
                        <div className="flex space-x-6">
                            <Link href="/privacy" className="text-neutral-400 hover:text-primary-400 transition-colors text-sm">
                                Privacy Policy
                            </Link>
                            <Link href="/terms" className="text-neutral-400 hover:text-primary-400 transition-colors text-sm">
                                Terms of Service
                            </Link>
                            <Link href="/help" className="text-neutral-400 hover:text-primary-400 transition-colors text-sm">
                                Help Center
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};
