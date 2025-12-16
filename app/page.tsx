'use client';

import React, { useState } from 'react';
import { AuthProvider } from '@/contexts/AuthContext';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { LoginModal } from '@/components/auth/LoginModal';
import { SignupModal } from '@/components/auth/SignupModal';
import { HeroSection } from '@/components/home/HeroSection';
import { HowItWorks } from '@/components/home/HowItWorks';
import { ServiceCategories } from '@/components/home/ServiceCategories';
import { TrustSection } from '@/components/home/TrustSection';
import { CTASection } from '@/components/home/CTASection';

export default function Home() {
    const [loginModalOpen, setLoginModalOpen] = useState(false);
    const [signupModalOpen, setSignupModalOpen] = useState(false);

    const handleSwitchToSignup = () => {
        setLoginModalOpen(false);
        setSignupModalOpen(true);
    };

    const handleSwitchToLogin = () => {
        setSignupModalOpen(false);
        setLoginModalOpen(true);
    };

    return (
        <AuthProvider>
            <div className="min-h-screen">
                <Header
                    onLoginClick={() => setLoginModalOpen(true)}
                    onSignupClick={() => setSignupModalOpen(true)}
                />

                <main>
                    <HeroSection />
                    <HowItWorks />
                    <ServiceCategories />
                    <TrustSection />
                    <CTASection />
                </main>

                <Footer />

                {/* Modals */}
                <LoginModal
                    isOpen={loginModalOpen}
                    onClose={() => setLoginModalOpen(false)}
                    onSwitchToSignup={handleSwitchToSignup}
                />
                <SignupModal
                    isOpen={signupModalOpen}
                    onClose={() => setSignupModalOpen(false)}
                    onSwitchToLogin={handleSwitchToLogin}
                />
            </div>
        </AuthProvider>
    );
}
