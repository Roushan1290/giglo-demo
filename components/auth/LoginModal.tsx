'use client';

import React, { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/contexts/AuthContext';

interface LoginModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSwitchToSignup: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
    isOpen,
    onClose,
    onSwitchToSignup,
}) => {
    const { login } = useAuth();
    const [formData, setFormData] = useState({
        emailOrPhone: '',
        password: '',
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
        // Clear error when user starts typing
        if (errors[e.target.name]) {
            setErrors({
                ...errors,
                [e.target.name]: '',
            });
        }
    };

    const validate = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.emailOrPhone) {
            newErrors.emailOrPhone = 'Email or phone is required';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validate()) return;

        setIsLoading(true);
        try {
            await login(formData.emailOrPhone, formData.password);
            onClose();
            // Reset form
            setFormData({ emailOrPhone: '', password: '' });
        } catch (error) {
            setErrors({ submit: 'Invalid credentials. Please try again.' });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Welcome Back" size="sm">
            <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                    label="Email or Phone"
                    name="emailOrPhone"
                    type="text"
                    placeholder="Enter your email or phone number"
                    value={formData.emailOrPhone}
                    onChange={handleChange}
                    error={errors.emailOrPhone}
                />

                <Input
                    label="Password"
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    error={errors.password}
                />

                {errors.submit && (
                    <p className="text-sm text-red-600">{errors.submit}</p>
                )}

                <div className="flex items-center justify-between">
                    <label className="flex items-center">
                        <input type="checkbox" className="mr-2" />
                        <span className="text-sm text-neutral-600">Remember me</span>
                    </label>
                    <a href="#" className="text-sm text-primary-500 hover:text-primary-600">
                        Forgot password?
                    </a>
                </div>

                <Button
                    type="submit"
                    variant="primary"
                    className="w-full"
                    isLoading={isLoading}
                >
                    Login
                </Button>

                <div className="text-center">
                    <p className="text-sm text-neutral-600">
                        Don't have an account?{' '}
                        <button
                            type="button"
                            onClick={onSwitchToSignup}
                            className="text-primary-500 hover:text-primary-600 font-semibold"
                        >
                            Sign up
                        </button>
                    </p>
                </div>
            </form>
        </Modal>
    );
};
