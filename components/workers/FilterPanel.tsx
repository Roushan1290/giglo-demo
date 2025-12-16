'use client';

import React from 'react';
import { WorkerFilters, ServiceCategory, SkillLevel } from '@/types';
import { Select, Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { SERVICE_CATEGORIES } from '@/constants';
import { X } from 'lucide-react';

interface FilterPanelProps {
    filters: WorkerFilters;
    onFilterChange: (filters: WorkerFilters) => void;
    onClearFilters: () => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
    filters,
    onFilterChange,
    onClearFilters,
}) => {
    const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        onFilterChange({
            ...filters,
            category: e.target.value as ServiceCategory | undefined,
        });
    };

    const handleSkillLevelChange = (level: SkillLevel) => {
        const currentLevels = filters.skillLevel || [];
        const newLevels = currentLevels.includes(level)
            ? currentLevels.filter((l) => l !== level)
            : [...currentLevels, level];

        onFilterChange({
            ...filters,
            skillLevel: newLevels.length > 0 ? newLevels : undefined,
        });
    };

    const handleRatingChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        onFilterChange({
            ...filters,
            minRating: e.target.value ? Number(e.target.value) : undefined,
        });
    };

    const handleMaxRateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onFilterChange({
            ...filters,
            maxRate: e.target.value ? Number(e.target.value) : undefined,
        });
    };

    const handleMaxDistanceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onFilterChange({
            ...filters,
            maxDistance: e.target.value ? Number(e.target.value) : undefined,
        });
    };

    const handleVerifiedChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onFilterChange({
            ...filters,
            verified: e.target.checked || undefined,
        });
    };

    const hasActiveFilters =
        filters.category ||
        (filters.skillLevel && filters.skillLevel.length > 0) ||
        filters.minRating ||
        filters.maxRate ||
        filters.maxDistance ||
        filters.verified;

    return (
        <div className="glass-card p-6 space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg text-neutral-800">Filters</h3>
                {hasActiveFilters && (
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={onClearFilters}
                        className="text-primary-500"
                    >
                        <X className="w-4 h-4 mr-1" />
                        Clear All
                    </Button>
                )}
            </div>

            {/* Service Category */}
            <div>
                <Select
                    label="Service Category"
                    value={filters.category || ''}
                    onChange={handleCategoryChange}
                    options={[
                        { value: '', label: 'All Services' },
                        ...SERVICE_CATEGORIES.map((cat) => ({
                            value: cat.id,
                            label: cat.name,
                        })),
                    ]}
                />
            </div>

            {/* Skill Level */}
            <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Skill Level
                </label>
                <div className="space-y-2">
                    {(['beginner', 'intermediate', 'advanced', 'expert'] as SkillLevel[]).map(
                        (level) => (
                            <label key={level} className="flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={filters.skillLevel?.includes(level) || false}
                                    onChange={() => handleSkillLevelChange(level)}
                                    className="mr-2 w-4 h-4 text-primary-500 rounded focus:ring-primary-500"
                                />
                                <span className="text-neutral-700 capitalize">{level}</span>
                            </label>
                        )
                    )}
                </div>
            </div>

            {/* Minimum Rating */}
            <div>
                <Select
                    label="Minimum Rating"
                    value={filters.minRating?.toString() || ''}
                    onChange={handleRatingChange}
                    options={[
                        { value: '', label: 'Any Rating' },
                        { value: '4.5', label: '4.5+ Stars' },
                        { value: '4', label: '4+ Stars' },
                        { value: '3.5', label: '3.5+ Stars' },
                        { value: '3', label: '3+ Stars' },
                    ]}
                />
            </div>

            {/* Maximum Rate */}
            <div>
                <Input
                    label="Max Hourly Rate (₹)"
                    type="number"
                    placeholder="e.g., 500"
                    value={filters.maxRate || ''}
                    onChange={handleMaxRateChange}
                    min="0"
                />
            </div>

            {/* Maximum Distance */}
            <div>
                <Input
                    label="Max Distance (km)"
                    type="number"
                    placeholder="e.g., 10"
                    value={filters.maxDistance || ''}
                    onChange={handleMaxDistanceChange}
                    min="0"
                />
            </div>

            {/* Verified Only */}
            <div>
                <label className="flex items-center cursor-pointer">
                    <input
                        type="checkbox"
                        checked={filters.verified || false}
                        onChange={handleVerifiedChange}
                        className="mr-2 w-4 h-4 text-primary-500 rounded focus:ring-primary-500"
                    />
                    <span className="text-neutral-700 font-medium">Verified Workers Only</span>
                </label>
            </div>
        </div>
    );
};
