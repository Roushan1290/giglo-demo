import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    hover?: boolean;
    glass?: boolean;
    onClick?: () => void;
    style?: React.CSSProperties;
}

export const Card: React.FC<CardProps> = ({
    children,
    className = '',
    hover = false,
    glass = true,
    onClick,
    style,
}) => {
    const baseStyles = 'rounded-2xl p-6 transition-all duration-300';
    const glassStyles = glass ? 'glass-card' : 'bg-white border border-neutral-200 shadow-md';
    const hoverStyles = hover ? 'cursor-pointer hover:shadow-xl' : '';

    return (
        <div
            className={`${baseStyles} ${glassStyles} ${hoverStyles} ${className}`}
            onClick={onClick}
            style={style}
        >
            {children}
        </div>
    );
};
