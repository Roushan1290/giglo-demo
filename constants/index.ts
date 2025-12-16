import { ServiceCategory, ServiceCategoryInfo } from '@/types';

export const SERVICE_CATEGORIES: ServiceCategoryInfo[] = [
    {
        id: 'cleaning',
        name: 'House Cleaning',
        icon: 'Sparkles',
        description: 'Professional home and office cleaning services',
        averageRate: 300,
    },
    {
        id: 'plumbing',
        name: 'Plumbing',
        icon: 'Wrench',
        description: 'Pipe repairs, installations, and maintenance',
        averageRate: 500,
    },
    {
        id: 'electrical',
        name: 'Electrical Work',
        icon: 'Zap',
        description: 'Wiring, repairs, and electrical installations',
        averageRate: 600,
    },
    {
        id: 'painting',
        name: 'Painting',
        icon: 'Paintbrush',
        description: 'Interior and exterior painting services',
        averageRate: 400,
    },
    {
        id: 'carpentry',
        name: 'Carpentry',
        icon: 'Hammer',
        description: 'Furniture repair and woodwork',
        averageRate: 450,
    },
    {
        id: 'appliance-repair',
        name: 'Appliance Repair',
        icon: 'Settings',
        description: 'AC, fridge, washing machine repairs',
        averageRate: 550,
    },
    {
        id: 'pest-control',
        name: 'Pest Control',
        icon: 'Bug',
        description: 'Professional pest management services',
        averageRate: 800,
    },
    {
        id: 'gardening',
        name: 'Gardening',
        icon: 'Leaf',
        description: 'Garden maintenance and landscaping',
        averageRate: 350,
    },
    {
        id: 'moving',
        name: 'Moving & Packing',
        icon: 'Package',
        description: 'Relocation and packing services',
        averageRate: 1000,
    },
    {
        id: 'handyman',
        name: 'Handyman',
        icon: 'Wrench',
        description: 'General household repairs and maintenance',
        averageRate: 400,
    },
    {
        id: 'beauty',
        name: 'Beauty Services',
        icon: 'Scissors',
        description: 'Hair, makeup, and grooming at home',
        averageRate: 500,
    },
    {
        id: 'tutoring',
        name: 'Home Tutoring',
        icon: 'BookOpen',
        description: 'Private tutoring for all subjects',
        averageRate: 600,
    },
    {
        id: 'other',
        name: 'Other Services',
        icon: 'MoreHorizontal',
        description: 'Custom service requests',
        averageRate: 400,
    },
];

export const APP_NAME = 'Giglo';
export const APP_TAGLINE = 'Your Hyperlocal Gig Marketplace';
export const APP_DESCRIPTION =
    'Connect with verified local workers for everyday services. Fast, affordable, and reliable.';

export const CONTACT_EMAIL = 'support@giglo.in';
export const CONTACT_PHONE = '+91 1800-GIGLO-00';

export const SOCIAL_LINKS = {
    facebook: 'https://facebook.com/giglo',
    twitter: 'https://twitter.com/giglo',
    instagram: 'https://instagram.com/giglo',
    linkedin: 'https://linkedin.com/company/giglo',
};

export const MAX_SEARCH_RADIUS_KM = 25;
export const DEFAULT_SEARCH_RADIUS_KM = 5;

export const RATING_LABELS = {
    1: 'Poor',
    2: 'Fair',
    3: 'Good',
    4: 'Very Good',
    5: 'Excellent',
};
