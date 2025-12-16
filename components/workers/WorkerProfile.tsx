'use client';

import React from 'react';
import { Worker } from '@/types';
import { Modal } from '@/components/ui/Modal';
import { SkillBadge, Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { getWorkerReviews } from '@/data/mockWorkers';
import {
    MapPin,
    Star,
    IndianRupee,
    CheckCircle,
    Calendar,
    Award,
    MessageCircle,
    Heart,
} from 'lucide-react';

interface WorkerProfileProps {
    worker: Worker | null;
    isOpen: boolean;
    onClose: () => void;
    onBook: (worker: Worker) => void;
}

export const WorkerProfile: React.FC<WorkerProfileProps> = ({
    worker,
    isOpen,
    onClose,
    onBook,
}) => {
    if (!worker) return null;

    const reviews = getWorkerReviews(worker.id);

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="lg">
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-start space-x-4">
                    {worker.avatar && (
                        <img
                            src={worker.avatar}
                            alt={worker.name}
                            className="w-20 h-20 rounded-full object-cover border-4 border-primary-100"
                        />
                    )}

                    <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                            <h2 className="text-2xl font-bold text-neutral-800">{worker.name}</h2>
                            {worker.verified && (
                                <CheckCircle className="w-6 h-6 text-blue-600" />
                            )}
                        </div>

                        <div className="flex items-center space-x-4 mb-2">
                            <div className="flex items-center">
                                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500 mr-1" />
                                <span className="font-semibold text-lg">{worker.rating}</span>
                                <span className="text-neutral-500 ml-1">({worker.reviewCount} reviews)</span>
                            </div>

                            <Badge variant="success">
                                {worker.completedGigs} gigs completed
                            </Badge>
                        </div>

                        <div className="flex items-center text-neutral-600">
                            <MapPin className="w-4 h-4 mr-1" />
                            {worker.location.address}, {worker.location.city}
                        </div>
                    </div>
                </div>

                {/* Skills */}
                <div>
                    <h3 className="font-semibold text-lg mb-3">Skills & Expertise</h3>
                    <div className="flex flex-wrap gap-2">
                        {worker.skills.map((skill, index) => (
                            <div key={index} className="space-y-1">
                                <SkillBadge level={skill.level} />
                                {skill.yearsOfExperience && (
                                    <div className="text-xs text-neutral-500">
                                        {skill.yearsOfExperience} years experience
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bio */}
                {worker.bio && (
                    <div>
                        <h3 className="font-semibold text-lg mb-2">About</h3>
                        <p className="text-neutral-600 leading-relaxed">{worker.bio}</p>
                    </div>
                )}

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="glass-card p-4">
                        <div className="flex items-center text-primary-500 mb-2">
                            <IndianRupee className="w-5 h-5 mr-2" />
                            <span className="font-semibold">Hourly Rate</span>
                        </div>
                        <div className="text-2xl font-bold text-neutral-800">
                            ₹{worker.hourlyRate}
                        </div>
                    </div>

                    <div className="glass-card p-4">
                        <div className="flex items-center text-primary-500 mb-2">
                            <Calendar className="w-5 h-5 mr-2" />
                            <span className="font-semibold">Member Since</span>
                        </div>
                        <div className="text-lg font-semibold text-neutral-800">
                            {new Date(worker.joinedDate).toLocaleDateString('en-IN', {
                                month: 'short',
                                year: 'numeric',
                            })}
                        </div>
                    </div>

                    <div className="glass-card p-4">
                        <div className="flex items-center text-primary-500 mb-2">
                            <Award className="w-5 h-5 mr-2" />
                            <span className="font-semibold">Completed Gigs</span>
                        </div>
                        <div className="text-2xl font-bold text-neutral-800">
                            {worker.completedGigs}
                        </div>
                    </div>

                    <div className="glass-card p-4">
                        <div className="flex items-center text-primary-500 mb-2">
                            <Star className="w-5 h-5 mr-2" />
                            <span className="font-semibold">Average Rating</span>
                        </div>
                        <div className="text-2xl font-bold text-neutral-800">
                            {worker.rating} / 5.0
                        </div>
                    </div>
                </div>

                {/* Languages */}
                {worker.languages && worker.languages.length > 0 && (
                    <div>
                        <h3 className="font-semibold text-lg mb-2">Languages</h3>
                        <div className="flex flex-wrap gap-2">
                            {worker.languages.map((lang) => (
                                <Badge key={lang} variant="secondary">
                                    {lang}
                                </Badge>
                            ))}
                        </div>
                    </div>
                )}

                {/* Reviews */}
                {reviews.length > 0 && (
                    <div>
                        <h3 className="font-semibold text-lg mb-3">Recent Reviews</h3>
                        <div className="space-y-3 max-h-64 overflow-y-auto">
                            {reviews.slice(0, 5).map((review) => (
                                <div key={review.id} className="glass-card p-4">
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center">
                                            {[...Array(5)].map((_, i) => (
                                                <Star
                                                    key={i}
                                                    className={`w-4 h-4 ${i < review.rating
                                                            ? 'text-yellow-500 fill-yellow-500'
                                                            : 'text-neutral-300'
                                                        }`}
                                                />
                                            ))}
                                        </div>
                                        <span className="text-xs text-neutral-500">
                                            {new Date(review.createdAt).toLocaleDateString('en-IN')}
                                        </span>
                                    </div>
                                    <p className="text-neutral-700 text-sm">{review.comment}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Actions */}
                <div className="flex space-x-3 pt-4 border-t border-neutral-200">
                    <Button
                        variant="ghost"
                        className="flex-1"
                        onClick={() => { }}
                    >
                        <Heart className="w-5 h-5 mr-2" />
                        Save Worker
                    </Button>
                    <Button
                        variant="ghost"
                        className="flex-1"
                        onClick={() => { }}
                    >
                        <MessageCircle className="w-5 h-5 mr-2" />
                        Message
                    </Button>
                    <Button
                        variant="primary"
                        className="flex-1"
                        onClick={() => {
                            onBook(worker);
                            onClose();
                        }}
                    >
                        Book Now
                    </Button>
                </div>
            </div>
        </Modal>
    );
};
