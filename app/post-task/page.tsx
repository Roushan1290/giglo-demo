'use client';

import React, { Suspense, useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { LoginModal } from '@/components/auth/LoginModal';
import { SignupModal } from '@/components/auth/SignupModal';
import { Input, TextArea, Select } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { PostTaskFormData, ServiceCategory } from '@/types';
import { SERVICE_CATEGORIES } from '@/constants';
import { Calendar, MapPin, IndianRupee, AlertCircle, CheckCircle } from 'lucide-react';

function PostTaskContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { isAuthenticated } = useAuth();

    const [loginModalOpen, setLoginModalOpen] = useState(false);
    const [signupModalOpen, setSignupModalOpen] = useState(false);
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const [formData, setFormData] = useState<PostTaskFormData>({
        category: 'cleaning' as ServiceCategory,
        title: '',
        description: '',
        location: {
            lat: 0,
            lng: 0,
            address: '',
            city: '',
            state: '',
            pincode: '',
        },
        isEmergency: false,
        budget: {
            min: 0,
            max: 0,
        },
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

    // Pre-fill category from URL if available
    useEffect(() => {
        const category = searchParams.get('category') as ServiceCategory;
        if (category) {
            setFormData((prev) => ({ ...prev, category }));
        }
    }, [searchParams]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value, type } = e.target;

        if (name.startsWith('budget.')) {
            const budgetField = name.split('.')[1] as 'min' | 'max';
            setFormData({
                ...formData,
                budget: {
                    ...formData.budget,
                    [budgetField]: Number(value),
                },
            });
        } else if (name.startsWith('location.')) {
            const locationField = name.split('.')[1];
            setFormData({
                ...formData,
                location: {
                    ...formData.location,
                    [locationField]: value,
                },
            });
        } else if (type === 'checkbox') {
            setFormData({
                ...formData,
                [name]: (e.target as HTMLInputElement).checked,
            });
        } else {
            setFormData({
                ...formData,
                [name]: value,
            });
        }

        // Clear error
        if (errors[name]) {
            setErrors({ ...errors, [name]: '' });
        }
    };

    const validateStep1 = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.category) {
            newErrors.category = 'Please select a service category';
        }

        if (!formData.title.trim()) {
            newErrors.title = 'Please provide a task title';
        }

        if (!formData.description.trim()) {
            newErrors.description = 'Please describe your task';
        } else if (formData.description.length < 20) {
            newErrors.description = 'Please provide more details (at least 20 characters)';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const validateStep2 = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.location.address.trim()) {
            newErrors['location.address'] = 'Please enter your address';
        }

        if (!formData.location.city.trim()) {
            newErrors['location.city'] = 'Please enter your city';
        }

        if (!formData.location.pincode.trim()) {
            newErrors['location.pincode'] = 'Please enter your pincode';
        }

        if (formData.budget.min <= 0) {
            newErrors['budget.min'] = 'Please enter a minimum budget';
        }

        if (formData.budget.max <= 0) {
            newErrors['budget.max'] = 'Please enter a maximum budget';
        }

        if (formData.budget.max < formData.budget.min) {
            newErrors['budget.max'] = 'Maximum budget must be greater than minimum';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNext = () => {
        if (step === 1 && validateStep1()) {
            setStep(2);
        }
    };

    const handleBack = () => {
        setStep(1);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!isAuthenticated) {
            setLoginModalOpen(true);
            return;
        }

        if (!validateStep2()) return;

        setIsSubmitting(true);

        // TODO: Replace with actual API call
        await new Promise((resolve) => setTimeout(resolve, 2000));

        setIsSubmitting(false);
        setSubmitted(true);

        // Redirect to dashboard after 3 seconds
        setTimeout(() => {
            router.push('/dashboard');
        }, 3000);
    };

    if (submitted) {
        return (
            <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
                <Card className="max-w-md text-center">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-12 h-12 text-green-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-neutral-800 mb-2">
                        Task Posted Successfully!
                    </h2>
                    <p className="text-neutral-600 mb-6">
                        We're finding the best workers for you. You'll be redirected to your dashboard shortly.
                    </p>
                    <div className="animate-pulse text-primary-500 font-semibold">
                        Redirecting...
                    </div>
                </Card>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-neutral-50">
            <Header
                onLoginClick={() => setLoginModalOpen(true)}
                onSignupClick={() => setSignupModalOpen(true)}
            />

            <main className="pt-24 pb-16">
                <div className="container-custom max-w-3xl">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1 className="text-4xl font-black text-neutral-800 mb-2">
                            Post a Task
                        </h1>
                        <p className="text-neutral-600 text-lg">
                            Tell us what you need, and we'll find the perfect worker for you
                        </p>
                    </div>

                    {/* Progress Steps */}
                    <div className="flex items-center justify-center mb-8">
                        <div className="flex items-center space-x-4">
                            <div className={`flex items-center ${step >= 1 ? 'text-primary-500' : 'text-neutral-400'}`}>
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= 1 ? 'bg-primary-500 text-white' : 'bg-neutral-200'}`}>
                                    1
                                </div>
                                <span className="ml-2 font-semibold hidden sm:inline">Task Details</span>
                            </div>
                            <div className="w-16 h-1 bg-neutral-200">
                                <div className={`h-full ${step >= 2 ? 'bg-primary-500' : 'bg-neutral-200'} transition-all`} />
                            </div>
                            <div className={`flex items-center ${step >= 2 ? 'text-primary-500' : 'text-neutral-400'}`}>
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= 2 ? 'bg-primary-500 text-white' : 'bg-neutral-200'}`}>
                                    2
                                </div>
                                <span className="ml-2 font-semibold hidden sm:inline">Location & Budget</span>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <Card>
                        <form onSubmit={handleSubmit}>
                            {step === 1 && (
                                <div className="space-y-6">
                                    <Select
                                        label="Service Category"
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        error={errors.category}
                                        options={SERVICE_CATEGORIES.map((cat) => ({
                                            value: cat.id,
                                            label: cat.name,
                                        }))}
                                    />

                                    <Input
                                        label="Task Title"
                                        name="title"
                                        placeholder="e.g., Deep cleaning for 2BHK apartment"
                                        value={formData.title}
                                        onChange={handleChange}
                                        error={errors.title}
                                    />

                                    <TextArea
                                        label="Task Description"
                                        name="description"
                                        placeholder="Describe your task in detail. Include any specific requirements, preferred timing, etc."
                                        value={formData.description}
                                        onChange={handleChange}
                                        error={errors.description}
                                        rows={6}
                                    />

                                    <div className="flex items-start">
                                        <input
                                            type="checkbox"
                                            name="isEmergency"
                                            checked={formData.isEmergency}
                                            onChange={handleChange}
                                            className="mr-2 mt-1 w-4 h-4 text-primary-500 rounded focus:ring-primary-500"
                                        />
                                        <div>
                                            <label className="font-medium text-neutral-800">
                                                This is an emergency request
                                            </label>
                                            <p className="text-sm text-neutral-600">
                                                Emergency requests are prioritized and matched faster
                                            </p>
                                        </div>
                                    </div>

                                    <Button
                                        type="button"
                                        variant="primary"
                                        className="w-full"
                                        onClick={handleNext}
                                    >
                                        Continue
                                    </Button>
                                </div>
                            )}

                            {step === 2 && (
                                <div className="space-y-6">
                                    <div className="flex items-center text-primary-500 mb-4">
                                        <MapPin className="w-5 h-5 mr-2" />
                                        <h3 className="font-semibold text-lg">Location Details</h3>
                                    </div>

                                    <Input
                                        label="Full Address"
                                        name="location.address"
                                        placeholder="House/Flat No., Street Name"
                                        value={formData.location.address}
                                        onChange={handleChange}
                                        error={errors['location.address']}
                                    />

                                    <div className="grid grid-cols-2 gap-4">
                                        <Input
                                            label="City"
                                            name="location.city"
                                            placeholder="e.g., New Delhi"
                                            value={formData.location.city}
                                            onChange={handleChange}
                                            error={errors['location.city']}
                                        />

                                        <Input
                                            label="Pincode"
                                            name="location.pincode"
                                            placeholder="e.g., 110001"
                                            value={formData.location.pincode}
                                            onChange={handleChange}
                                            error={errors['location.pincode']}
                                        />
                                    </div>

                                    <div className="flex items-center text-primary-500 mb-4 pt-4">
                                        <IndianRupee className="w-5 h-5 mr-2" />
                                        <h3 className="font-semibold text-lg">Budget Range</h3>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <Input
                                            label="Minimum Budget (₹)"
                                            name="budget.min"
                                            type="number"
                                            placeholder="e.g., 500"
                                            value={formData.budget.min || ''}
                                            onChange={handleChange}
                                            error={errors['budget.min']}
                                        />

                                        <Input
                                            label="Maximum Budget (₹)"
                                            name="budget.max"
                                            type="number"
                                            placeholder="e.g., 1000"
                                            value={formData.budget.max || ''}
                                            onChange={handleChange}
                                            error={errors['budget.max']}
                                        />
                                    </div>

                                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start">
                                        <AlertCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                                        <p className="text-sm text-blue-800">
                                            Your budget range helps us match you with workers in your price range. Final price will be negotiated with the worker.
                                        </p>
                                    </div>

                                    <div className="flex space-x-4 pt-4">
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            onClick={handleBack}
                                            className="flex-1"
                                        >
                                            Back
                                        </Button>
                                        <Button
                                            type="submit"
                                            variant="primary"
                                            className="flex-1"
                                            isLoading={isSubmitting}
                                        >
                                            Post Task
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </form>
                    </Card>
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

export default function PostTaskPage() {
    return (
        <AuthProvider>
            <PostTaskContent />
        </AuthProvider>
    );
}
