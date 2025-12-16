import React from 'react';
import { Worker } from '@/types';
import { MapPin, Star, IndianRupee, CheckCircle, Clock } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { SkillBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

interface WorkerCardProps {
    worker: Worker;
    onViewProfile: (worker: Worker) => void;
    onBook: (worker: Worker) => void;
}

export const WorkerCard: React.FC<WorkerCardProps> = ({ worker, onViewProfile, onBook }) => {
    const primarySkill = worker.skills[0];

    const availabilityConfig = {
        available: { label: 'Available Now', color: 'text-green-600', icon: CheckCircle },
        busy: { label: 'Busy', color: 'text-yellow-600', icon: Clock },
        offline: { label: 'Offline', color: 'text-neutral-400', icon: Clock },
    };

    const availability = availabilityConfig[worker.availability];
    const AvailabilityIcon = availability.icon;

    return (
        <Card hover className="h-full flex flex-col">
            <div className="flex items-start space-x-4 mb-4">
                {/* Avatar */}
                {worker.avatar ? (
                    <img
                        src={worker.avatar}
                        alt={worker.name}
                        className="w-16 h-16 rounded-full object-cover border-2 border-primary-200 flex-shrink-0"
                        loading="lazy"
                    />
                ) : (
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-400 rounded-full flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                        {worker.name.charAt(0)}
                    </div>
                )}

                {/* Info */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                        <div>
                            <h3 className="font-bold text-lg text-neutral-800 truncate">
                                {worker.name}
                            </h3>
                            {worker.verified && (
                                <div className="flex items-center text-blue-600 text-sm">
                                    <CheckCircle className="w-4 h-4 mr-1" />
                                    Verified
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center mt-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 mr-1" />
                        <span className="font-semibold text-neutral-800">{worker.rating}</span>
                        <span className="text-neutral-500 text-sm ml-1">({worker.reviewCount})</span>
                    </div>
                </div>
            </div>

            {/* Skill Badge */}
            {primarySkill && (
                <div className="mb-3">
                    <SkillBadge level={primarySkill.level} />
                </div>
            )}

            {/* Bio */}
            {worker.bio && (
                <p className="text-neutral-600 text-sm mb-4 line-clamp-2">
                    {worker.bio}
                </p>
            )}

            {/* Details */}
            <div className="space-y-2 mb-4 flex-1">
                <div className="flex items-center text-sm text-neutral-600">
                    <MapPin className="w-4 h-4 mr-2 text-primary-500 flex-shrink-0" />
                    <span className="truncate">{worker.location.address}</span>
                    {worker.distance && (
                        <span className="ml-2 text-neutral-500 flex-shrink-0">({worker.distance} km)</span>
                    )}
                </div>

                <div className="flex items-center text-sm text-neutral-600">
                    <IndianRupee className="w-4 h-4 mr-2 text-primary-500" />
                    ₹{worker.hourlyRate}/hr
                </div>

                <div className={`flex items-center text-sm ${availability.color}`}>
                    <AvailabilityIcon className="w-4 h-4 mr-2" />
                    {availability.label}
                </div>
            </div>

            {/* Languages */}
            {worker.languages && worker.languages.length > 0 && (
                <div className="mb-4">
                    <div className="flex flex-wrap gap-1">
                        {worker.languages.map((lang) => (
                            <span
                                key={lang}
                                className="text-xs bg-neutral-100 text-neutral-600 px-2 py-1 rounded"
                            >
                                {lang}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Actions */}
            <div className="flex space-x-2 pt-4 border-t border-neutral-200">
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onViewProfile(worker)}
                    className="flex-1"
                >
                    View Profile
                </Button>
                <Button
                    variant="primary"
                    size="sm"
                    onClick={() => onBook(worker)}
                    className="flex-1"
                    disabled={worker.availability === 'offline'}
                >
                    Book Now
                </Button>
            </div>
        </Card>
    );
};
