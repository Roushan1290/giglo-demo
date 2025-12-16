import React from 'react';
import Link from 'next/link';
import { Gig, GigStatusConfig } from '@/types';
import { Card } from '@/components/ui/Card';
import { Badge, StatusBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { MapPin, Calendar, IndianRupee, AlertCircle } from 'lucide-react';

interface GigCardProps {
    gig: Gig;
}

export const GigCard: React.FC<GigCardProps> = ({ gig }) => {
    const statusConfig = GigStatusConfig[gig.status];

    return (
        <Card hover>
            <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                    <h3 className="font-bold text-lg text-neutral-800 mb-1">
                        {gig.title}
                    </h3>
                    <p className="text-neutral-600 text-sm line-clamp-2 mb-2">
                        {gig.description}
                    </p>
                </div>
                {gig.isEmergency && (
                    <Badge variant="danger" className="ml-2">
                        <AlertCircle className="w-3 h-3 mr-1" />
                        Emergency
                    </Badge>
                )}
            </div>

            <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-neutral-600">
                    <MapPin className="w-4 h-4 mr-2 text-primary-500" />
                    {gig.location.address}, {gig.location.city}
                </div>

                {gig.scheduledDate && (
                    <div className="flex items-center text-sm text-neutral-600">
                        <Calendar className="w-4 h-4 mr-2 text-primary-500" />
                        Scheduled: {new Date(gig.scheduledDate).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                        })}
                    </div>
                )}

                <div className="flex items-center text-sm text-neutral-600">
                    <IndianRupee className="w-4 h-4 mr-2 text-primary-500" />
                    Budget: ₹{gig.budget.min} - ₹{gig.budget.max}
                </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
                <StatusBadge status={statusConfig.label} color={statusConfig.color} />

                <Link href={`/gig/${gig.id}`}>
                    <Button variant="ghost" size="sm">
                        View Details
                    </Button>
                </Link>
            </div>
        </Card>
    );
};
