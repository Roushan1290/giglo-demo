// User Types
export interface User {
    id: string;
    name: string;
    email: string;
    phone: string;
    avatar?: string;
    location?: Location;
    createdAt: Date;
    savedWorkers?: string[]; // Worker IDs
}

// Worker Types
export interface Worker {
    id: string;
    name: string;
    email: string;
    phone: string;
    avatar?: string;
    location: Location;
    skills: SkillBadge[];
    rating: number;
    reviewCount: number;
    hourlyRate: number;
    availability: 'available' | 'busy' | 'offline';
    verified: boolean;
    joinedDate: Date;
    completedGigs: number;
    bio?: string;
    languages?: string[];
    distance?: number; // Distance from user in km
}

// Skill Badge System
export interface SkillBadge {
    category: ServiceCategory;
    level: SkillLevel;
    verifiedAt: Date;
    yearsOfExperience?: number;
}

export type SkillLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';

export const SkillLevelConfig = {
    beginner: {
        label: 'Level 1: Beginner',
        color: 'bg-blue-500',
        description: '0-1 years experience',
    },
    intermediate: {
        label: 'Level 2: Intermediate',
        color: 'bg-green-500',
        description: '1-3 years experience',
    },
    advanced: {
        label: 'Level 3: Advanced',
        color: 'bg-orange-500',
        description: '3-5 years experience',
    },
    expert: {
        label: 'Level 4: Expert',
        color: 'bg-purple-500',
        description: '5+ years experience',
    },
};

// Service Categories
export type ServiceCategory =
    | 'cleaning'
    | 'plumbing'
    | 'electrical'
    | 'painting'
    | 'carpentry'
    | 'appliance-repair'
    | 'pest-control'
    | 'gardening'
    | 'moving'
    | 'handyman'
    | 'beauty'
    | 'tutoring'
    | 'other';

export interface ServiceCategoryInfo {
    id: ServiceCategory;
    name: string;
    icon: string;
    description: string;
    averageRate: number;
}

// Location Types
export interface Location {
    lat: number;
    lng: number;
    address: string;
    city: string;
    state: string;
    pincode: string;
}

// Gig/Task Types
export interface Gig {
    id: string;
    customerId: string;
    workerId?: string;
    category: ServiceCategory;
    title: string;
    description: string;
    location: Location;
    scheduledDate?: Date;
    isEmergency: boolean;
    status: GigStatus;
    budget: {
        min: number;
        max: number;
    };
    createdAt: Date;
    updatedAt: Date;
    completedAt?: Date;
    review?: Review;
}

export type GigStatus =
    | 'pending' // Posted, waiting for worker
    | 'matched' // Worker assigned
    | 'accepted' // Worker accepted
    | 'in-progress' // Work started
    | 'completed' // Work completed
    | 'cancelled' // Cancelled by customer or worker
    | 'disputed'; // Issue raised

export const GigStatusConfig = {
    pending: {
        label: 'Finding Worker',
        color: 'bg-yellow-500',
        icon: 'Search',
    },
    matched: {
        label: 'Worker Matched',
        color: 'bg-blue-500',
        icon: 'UserCheck',
    },
    accepted: {
        label: 'Accepted',
        color: 'bg-green-500',
        icon: 'CheckCircle',
    },
    'in-progress': {
        label: 'In Progress',
        color: 'bg-orange-500',
        icon: 'Clock',
    },
    completed: {
        label: 'Completed',
        color: 'bg-green-600',
        icon: 'CheckCircle2',
    },
    cancelled: {
        label: 'Cancelled',
        color: 'bg-red-500',
        icon: 'XCircle',
    },
    disputed: {
        label: 'Disputed',
        color: 'bg-red-600',
        icon: 'AlertTriangle',
    },
};

// Review Types
export interface Review {
    id: string;
    gigId: string;
    customerId: string;
    workerId: string;
    rating: number; // 1-5
    comment: string;
    createdAt: Date;
    helpful?: number; // How many found this helpful
}

// Notification Types
export interface Notification {
    id: string;
    userId: string;
    type: NotificationType;
    title: string;
    message: string;
    read: boolean;
    createdAt: Date;
    actionUrl?: string;
    metadata?: Record<string, any>;
}

export type NotificationType =
    | 'gig-matched'
    | 'gig-accepted'
    | 'gig-started'
    | 'gig-completed'
    | 'gig-cancelled'
    | 'review-received'
    | 'payment-received'
    | 'system';

// Filter Types
export interface WorkerFilters {
    category?: ServiceCategory;
    skillLevel?: SkillLevel[];
    minRating?: number;
    maxRate?: number;
    maxDistance?: number; // in km
    availability?: Worker['availability'][];
    verified?: boolean;
}

// Sorting Options
export type WorkerSortBy = 'distance' | 'rating' | 'price-low' | 'price-high' | 'experience';

// Chat/Message Types
export interface Message {
    id: string;
    gigId: string;
    senderId: string;
    receiverId: string;
    content: string;
    timestamp: Date;
    read: boolean;
}

// Subscription Plans
export interface SubscriptionPlan {
    id: string;
    name: string;
    price: number;
    duration: 'monthly' | 'quarterly' | 'yearly';
    features: string[];
    discount?: number;
}

// API Response Types
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}

// Form Types
export interface PostTaskFormData {
    category: ServiceCategory;
    title: string;
    description: string;
    location: Location;
    scheduledDate?: Date;
    isEmergency: boolean;
    budget: {
        min: number;
        max: number;
    };
}

export interface LoginFormData {
    emailOrPhone: string;
    password: string;
}

export interface SignupFormData {
    name: string;
    email: string;
    phone: string;
    password: string;
    confirmPassword: string;
}
