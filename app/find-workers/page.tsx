'use client';

import React, { Suspense, useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AuthProvider } from '@/contexts/AuthContext';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { LoginModal } from '@/components/auth/LoginModal';
import { SignupModal } from '@/components/auth/SignupModal';
import { WorkerCard } from '@/components/workers/WorkerCard';
import { WorkerProfile } from '@/components/workers/WorkerProfile';
import { FilterPanel } from '@/components/workers/FilterPanel';
import { WorkerCardSkeleton } from '@/components/ui/LoadingSpinner';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Worker, WorkerFilters, WorkerSortBy, ServiceCategory } from '@/types';
import { MOCK_WORKERS_500, addDistanceToWorkers } from '@/data/mockWorkers';
import { useGeolocation } from '@/hooks/useGeolocation';
import { useDebounce } from '@/hooks/useDebounce';
import { Search, SlidersHorizontal, MapPin, Grid, List } from 'lucide-react';

function FindWorkersContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { latitude, longitude, loading: locationLoading } = useGeolocation();

    const [loginModalOpen, setLoginModalOpen] = useState(false);
    const [signupModalOpen, setSignupModalOpen] = useState(false);
    const [selectedWorker, setSelectedWorker] = useState<Worker | null>(null);
    const [showFilters, setShowFilters] = useState(false);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState<WorkerSortBy>('distance');
    const [filters, setFilters] = useState<WorkerFilters>({});
    const [workers, setWorkers] = useState<Worker[]>([]);
    const [loading, setLoading] = useState(true);

    const debouncedSearch = useDebounce(searchQuery, 300);

    // Initialize filters from URL params
    useEffect(() => {
        const category = searchParams.get('category') as ServiceCategory;
        if (category) {
            setFilters((prev) => ({ ...prev, category }));
        }
    }, [searchParams]);

    // Load and filter workers
    useEffect(() => {
        setLoading(true);

        // Add distance to workers if we have user location
        let processedWorkers = [...MOCK_WORKERS_500];
        if (latitude && longitude) {
            processedWorkers = addDistanceToWorkers(processedWorkers, {
                lat: latitude,
                lng: longitude,
                address: '',
                city: '',
                state: '',
                pincode: '',
            });
        }

        // Apply filters
        let filteredWorkers = processedWorkers.filter((worker) => {
            // Search query
            if (debouncedSearch) {
                const query = debouncedSearch.toLowerCase();
                const matchesName = worker.name.toLowerCase().includes(query);
                const matchesLocation = worker.location.address.toLowerCase().includes(query);
                const matchesBio = worker.bio?.toLowerCase().includes(query);
                if (!matchesName && !matchesLocation && !matchesBio) return false;
            }

            // Category filter
            if (filters.category) {
                const hasCategory = worker.skills.some((skill: any) => skill.category === filters.category);
                if (!hasCategory) return false;
            }

            // Skill level filter
            if (filters.skillLevel && filters.skillLevel.length > 0) {
                const hasSkillLevel = worker.skills.some((skill: any) =>
                    filters.skillLevel!.includes(skill.level)
                );
                if (!hasSkillLevel) return false;
            }

            // Rating filter
            if (filters.minRating && worker.rating < filters.minRating) {
                return false;
            }

            // Max rate filter
            if (filters.maxRate && worker.hourlyRate > filters.maxRate) {
                return false;
            }

            // Max distance filter
            if (filters.maxDistance && worker.distance && worker.distance > filters.maxDistance) {
                return false;
            }

            // Verified filter
            if (filters.verified && !worker.verified) {
                return false;
            }

            return true;
        });

        // Apply sorting
        filteredWorkers.sort((a, b) => {
            switch (sortBy) {
                case 'distance':
                    return (a.distance || 999) - (b.distance || 999);
                case 'rating':
                    return b.rating - a.rating;
                case 'price-low':
                    return a.hourlyRate - b.hourlyRate;
                case 'price-high':
                    return b.hourlyRate - a.hourlyRate;
                case 'experience':
                    return b.completedGigs - a.completedGigs;
                default:
                    return 0;
            }
        });

        setWorkers(filteredWorkers);
        setLoading(false);
    }, [debouncedSearch, filters, sortBy, latitude, longitude]);

    const handleBook = (worker: Worker) => {
        router.push(`/post-task?workerId=${worker.id}`);
    };

    const handleClearFilters = () => {
        setFilters({});
        setSearchQuery('');
    };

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
                            Find Local Workers
                        </h1>
                        <p className="text-neutral-600 text-lg">
                            {workers.length} verified workers available in your area
                        </p>
                    </div>

                    {/* Search and Controls */}
                    <div className="glass-card p-4 mb-6">
                        <div className="flex flex-col md:flex-row gap-4">
                            {/* Search */}
                            <div className="flex-1 relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                                <input
                                    type="text"
                                    placeholder="Search by name, location, or service..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
                                />
                            </div>

                            {/* Sort */}
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value as WorkerSortBy)}
                                className="px-4 py-3 rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
                            >
                                <option value="distance">Nearest First</option>
                                <option value="rating">Highest Rated</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                                <option value="experience">Most Experienced</option>
                            </select>

                            {/* Filter Toggle */}
                            <Button
                                variant="ghost"
                                onClick={() => setShowFilters(!showFilters)}
                                className="md:hidden"
                            >
                                <SlidersHorizontal className="w-5 h-5 mr-2" />
                                Filters
                            </Button>

                            {/* View Mode */}
                            <div className="hidden md:flex space-x-2">
                                <button
                                    onClick={() => setViewMode('grid')}
                                    className={`p-2 rounded ${viewMode === 'grid'
                                            ? 'bg-primary-500 text-white'
                                            : 'bg-white text-neutral-600 hover:bg-neutral-100'
                                        }`}
                                >
                                    <Grid className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={() => setViewMode('list')}
                                    className={`p-2 rounded ${viewMode === 'list'
                                            ? 'bg-primary-500 text-white'
                                            : 'bg-white text-neutral-600 hover:bg-neutral-100'
                                        }`}
                                >
                                    <List className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                        {/* Filters Sidebar */}
                        <div className={`lg:block ${showFilters ? 'block' : 'hidden'}`}>
                            <FilterPanel
                                filters={filters}
                                onFilterChange={setFilters}
                                onClearFilters={handleClearFilters}
                            />
                        </div>

                        {/* Workers Grid */}
                        <div className="lg:col-span-3">
                            {loading || locationLoading ? (
                                <div className={`grid ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'} gap-6`}>
                                    {[1, 2, 3, 4, 5, 6].map((i) => (
                                        <WorkerCardSkeleton key={i} />
                                    ))}
                                </div>
                            ) : workers.length === 0 ? (
                                <div className="glass-card p-12 text-center">
                                    <MapPin className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
                                    <h3 className="text-xl font-bold text-neutral-800 mb-2">
                                        No workers found
                                    </h3>
                                    <p className="text-neutral-600 mb-4">
                                        Try adjusting your filters or search query
                                    </p>
                                    <Button variant="primary" onClick={handleClearFilters}>
                                        Clear Filters
                                    </Button>
                                </div>
                            ) : (
                                <div className={`grid ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'} gap-6`}>
                                    {workers.map((worker) => (
                                        <WorkerCard
                                            key={worker.id}
                                            worker={worker}
                                            onViewProfile={setSelectedWorker}
                                            onBook={handleBook}
                                        />
                                    ))}
                                </div>
                            )}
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
            <WorkerProfile
                worker={selectedWorker}
                isOpen={!!selectedWorker}
                onClose={() => setSelectedWorker(null)}
                onBook={handleBook}
            />
        </div>
    );
}

export default function FindWorkersPage() {
    return (
        <AuthProvider>
            <Suspense fallback={<div className="min-h-screen bg-neutral-50 flex items-center justify-center"><div className="text-2xl">Loading...</div></div>}>
                <FindWorkersContent />
            </Suspense>
        </AuthProvider>
    );
}
