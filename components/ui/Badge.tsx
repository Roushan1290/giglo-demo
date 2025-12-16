import React from 'react';
import { SkillLevel, SkillLevelConfig } from '@/types';

interface BadgeProps {
    level: SkillLevel;
    className?: string;
}

export const SkillBadge: React.FC<BadgeProps> = ({ level, className = '' }) => {
    const config = SkillLevelConfig[level];

    return (
        <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold text-white ${config.color} ${className}`}
            title={config.description}
        >
            {config.label}
        </span>
    );
};

interface StatusBadgeProps {
    status: string;
    color: string;
    className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, color, className = '' }) => {
    return (
        <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold text-white ${color} ${className}`}
        >
            {status}
        </span>
    );
};

interface SimpleBadgeProps {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
    className?: string;
}

export const Badge: React.FC<SimpleBadgeProps> = ({
    children,
    variant = 'primary',
    className = '',
}) => {
    const variants = {
        primary: 'bg-primary-500 text-white',
        secondary: 'bg-neutral-500 text-white',
        success: 'bg-green-500 text-white',
        warning: 'bg-yellow-500 text-white',
        danger: 'bg-red-500 text-white',
    };

    return (
        <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${variants[variant]} ${className}`}
        >
            {children}
        </span>
    );
};
