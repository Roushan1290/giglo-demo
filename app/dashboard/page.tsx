'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { LoginModal } from '@/components/auth/LoginModal';
import { SignupModal } from '@/components/auth/SignupModal';
import { GigCard } from '@/components/dashboard/GigCard';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { MOCK_GIGS } from '@/data/mockGigs';
import { Gig } from '@/types';
import {
    Plus,
    Clock,
    CheckCircle,
    XCircle,
    Search,
    User,
    MapPin,
    Mail,
    Phone,
} from 'lucide-react';

function DashboardContent() {
    const router = useRouter();
    const { user, isAuthenticated } = useAuth();
    const [loginModalOpen, setLoginModalOpen] = useState(false);
    const [signupModalOpen, setSignupModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<'active' | 'completed' | 'all'>('active');

    // Redirect if not authenticated
    React.useEffect(() => {
        if (!isAuthenticated) {
            router.push('/');
        }
    }, [isAuthenticated, router]);

    if (!isAuthenticated) {
        return null;
    }

    const activeGigs = MOCK_GIGS.filter(
        (gig) => gig.status === 'pending' || gig.status === 'accepted' || gig.status === 'in-progress'
    );

    const completedGigs = MOCK_GIGS.filter((gig) => gig.status === 'completed');

    const displayedGigs =
        activeTab === 'active' ? activeGigs : activeTab === 'completed' ? completedGigs : MOCK_GIGS;

    return (
        <div className="min-h-screen bg-neutral-50">
            <Header
                onLoginClick={() => setLoginModalOpen(true)}
                onSignupClick={() => setSignupModalOpen(true)}
            />

            <main className="pt-24 pb-16">
                <div className="container-custom">
                    {/* Page Header */}
                    <div className="mb-8">
                        <h1 className="text-4xl font-black text-neutral-800 mb-2">
                            Welcome back, {user?.name}!
                        </h1>
                        <p className="text-neutral-600 text-lg">
                            Manage your tasks and track your bookings
                        </p>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                        <Card className="text-center">
                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                                <Clock className="w-6 h-6 text-blue-600" />
                            </div>
                            <div className="text-3xl font-bold text-neutral-800 mb-1">
                                {activeGigs.length}
                            </div>
                            <div className="text-neutral-600 text-sm">Active Tasks</div>
                        </Card>

                        <Card className="text-center">
                            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                                <CheckCircle className="w-6 h-6 text-green-600" />
                            </div>
                            <div className="text-3xl font-bold text-neutral-800 mb-1">
                                {completedGigs.length}
                            </div>
                            <div className="text-neutral-600 text-sm">Completed</div>
                        </Card>

                        <Card className="text-center">
                            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                                <Search className="w-6 h-6 text-purple-600" />
                            </div>
                            <div className="text-3xl font-bold text-neutral-800 mb-1">
                                {MOCK_GIGS.filter((g) => g.status === 'pending').length}
                            </div>
                            <div className="text-neutral-600 text-sm">Finding Workers</div>
                        </Card>

                        <Card className="text-center">
                            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                                <XCircle className="w-6 h-6 text-orange-600" />
                            </div>
                            <div className="text-3xl font-bold text-neutral-800 mb-1">0</div>
                            <div className="text-neutral-600 text-sm">Cancelled</div>
                        </Card>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Quick Actions */}
                            <Card>
                                <h2 className="font-bold text-xl text-neutral-800 mb-4">Quick Actions</h2>
                                <div className="grid grid-cols-2 gap-4">
                                    <Button
                                        variant="primary"
                                        onClick={() => router.push('/post-task')}
                                        className="w-full"
                                    >
                                        <Plus className="w-5 h-5 mr-2" />
                                        Post New Task
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        onClick={() => router.push('/find-workers')}
                                        className="w-full"
                                    >
                                        <Search className="w-5 h-5 mr-2" />
                                        Find Workers
                                    </Button>
                                </div>
                            </Card>

                            {/* Tasks */}
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <h2 className="font-bold text-2xl text-neutral-800">My Tasks</h2>

                                    {/* Tabs */}
                                    <div className="flex space-x-2">
                                        <button
                                            onClick={() => setActiveTab('active')}
                                            className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === 'active'
                                                    ? 'bg-primary-500 text-white'
                                                    : 'bg-white text-neutral-600 hover:bg-neutral-100'
                                                }`}
                                        >
                                            Active
                                        </button>
                                        <button
                                            onClick={() => setActiveTab('completed')}
                                            className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === 'completed'
                                                    ? 'bg-primary-500 text-white'
                                                    : 'bg-white text-neutral-600 hover:bg-neutral-100'
                                                }`}
                                        >
                                            Completed
                                        </button>
                                        <button
                                            onClick={() => setActiveTab('all')}
                                            className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === 'all'
                                                    ? 'bg-primary-500 text-white'
                                                    : 'bg-white text-neutral-600 hover:bg-neutral-100'
                                                }`}
                                        >
                                            All
                                        </button>
                                    </div>
                                </div>

                                {displayedGigs.length === 0 ? (
                                    <Card className="text-center py-12">
                                        <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <Search className="w-8 h-8 text-neutral-400" />
                                        </div>
                                        <h3 className="text-xl font-bold text-neutral-800 mb-2">
                                            No tasks found
                                        </h3>
                                        <p className="text-neutral-600 mb-4">
                                            {activeTab === 'active'
                                                ? "You don't have any active tasks"
                                                : activeTab === 'completed'
                                                    ? "You haven't completed any tasks yet"
                                                    : "You haven't posted any tasks yet"}
                                        </p>
                                        <Button variant="primary" onClick={() => router.push('/post-task')}>
                                            Post Your First Task
                                        </Button>
                                    </Card>
                                ) : (
                                    <div className="space-y-4">
                                        {displayedGigs.map((gig) => (
                                            <GigCard key={gig.id} gig={gig} />
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Profile Card */}
                            <Card>
                                <h3 className="font-bold text-lg text-neutral-800 mb-4">Profile</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center">
                                        <User className="w-5 h-5 text-primary-500 mr-3" />
                                        <span className="text-neutral-700">{user?.name}</span>
                                    </div>
                                    <div className="flex items-center">
                                        <Mail className="w-5 h-5 text-primary-500 mr-3" />
                                        <span className="text-neutral-700 text-sm">{user?.email}</span>
                                    </div>
                                    <div className="flex items-center">
                                        <Phone className="w-5 h-5 text-primary-500 mr-3" />
                                        <span className="text-neutral-700">{user?.phone}</span>
                                    </div>
                                    {user?.location && (
                                        <div className="flex items-start">
                                            <MapPin className="w-5 h-5 text-primary-500 mr-3 mt-0.5" />
                                            <span className="text-neutral-700 text-sm">
                                                {user.location.city}, {user.location.state}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </Card>

                            {/* Saved Workers */}
                            <Card>
                                <h3 className="font-bold text-lg text-neutral-800 mb-4">Saved Workers</h3>
                                <p className="text-neutral-600 text-sm mb-4">
                                    You haven't saved any workers yet
                                </p>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => router.push('/find-workers')}
                                    className="w-full"
                                >
                                    Browse Workers
                                </Button>
                            </Card>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />

            {/* Modals */}
            <LoginModal
                isOpen={loginModalOpen}
                onClose={() => setLoginModalOpen(false)}
                onSwitchToSignup={() => {
                    setLoginModalOpen(false);
                    setSignupModalOpen(true);
                }}
            />
            <SignupModal
                isOpen={signupModalOpen}
                onClose={() => setSignupModalOpen(false)}
                onSwitchToLogin={() => {
                    setSignupModalOpen(false);
                    setLoginModalOpen(true);
                }}
            />
        </div>
    );
}

export default function DashboardPage() {
    return (
        <AuthProvider>
            <DashboardContent />
        </AuthProvider>
    );
}
