import { Worker, Review, Location } from '@/types';

// Calculate distance between two coordinates using Haversine formula
export function calculateDistance(
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
): number {
    const R = 6371; // Radius of the Earth in kilometers
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;
    return Math.round(distance * 10) / 10; // Round to 1 decimal place
}

// Add distance to workers based on user location
export function addDistanceToWorkers(
    workers: Worker[],
    userLocation: Location
): Worker[] {
    return workers.map((worker) => ({
        ...worker,
        distance: calculateDistance(
            userLocation.lat,
            userLocation.lng,
            worker.location.lat,
            worker.location.lng
        ),
    }));
}

// Indian names database
const firstNames = [
    'Rajesh', 'Priya', 'Amit', 'Sunita', 'Vikram', 'Lakshmi', 'Ravi', 'Anjali', 'Suresh', 'Kavita',
    'Manoj', 'Deepa', 'Arun', 'Meera', 'Sanjay', 'Pooja', 'Ramesh', 'Neha', 'Ashok', 'Rekha',
    'Dinesh', 'Sangeeta', 'Prakash', 'Shanti', 'Vijay', 'Radha', 'Mohan', 'Savita', 'Gopal', 'Usha',
    'Harish', 'Kamala', 'Naresh', 'Geeta', 'Pankaj', 'Suman', 'Rajiv', 'Asha', 'Satish', 'Vandana',
    'Mukesh', 'Kiran', 'Yogesh', 'Nisha', 'Rakesh', 'Seema', 'Mahesh', 'Rita', 'Sunil', 'Anita',
    'Ajay', 'Madhuri', 'Nitin', 'Preeti', 'Rohit', 'Swati', 'Sachin', 'Jyoti', 'Vishal', 'Manisha',
    'Deepak', 'Archana', 'Anand', 'Bharti', 'Prem', 'Chhaya', 'Kamal', 'Divya', 'Jagdish', 'Ekta',
    'Lalit', 'Farida', 'Mukund', 'Gayatri', 'Naveen', 'Heena', 'Om', 'Indira', 'Pramod', 'Jaya',
    'Rajeev', 'Kalpana', 'Santosh', 'Lata', 'Shyam', 'Mala', 'Tarun', 'Nirmala', 'Umesh', 'Parvati',
    'Vinod', 'Pushpa', 'Yash', 'Renu', 'Alok', 'Sarita', 'Bharat', 'Shobha', 'Chandan', 'Sudha',
    'Dilip', 'Sunaina', 'Gaurav', 'Tanvi', 'Hari', 'Uma', 'Jatin', 'Vaishali', 'Keshav', 'Vidya',
    'Lokesh', 'Yamini', 'Manish', 'Zoya', 'Nikhil', 'Aarti', 'Piyush', 'Babita', 'Ranjan', 'Chandni',
    'Shekhar', 'Damini', 'Tushar', 'Esha', 'Varun', 'Falguni', 'Wasim', 'Garima', 'Yusuf', 'Hema',
];

const lastNames = [
    'Kumar', 'Sharma', 'Patel', 'Singh', 'Verma', 'Gupta', 'Reddy', 'Rao', 'Nair', 'Iyer',
    'Joshi', 'Mehta', 'Desai', 'Shah', 'Agarwal', 'Bansal', 'Chopra', 'Malhotra', 'Kapoor', 'Khanna',
    'Bhatia', 'Sethi', 'Arora', 'Saxena', 'Sinha', 'Jain', 'Agrawal', 'Mittal', 'Goel', 'Tiwari',
    'Pandey', 'Mishra', 'Dubey', 'Chaudhary', 'Yadav', 'Chauhan', 'Rathore', 'Rajput', 'Thakur', 'Bisht',
    'Rawat', 'Negi', 'Bhatt', 'Jha', 'Choudhury', 'Das', 'Dutta', 'Ghosh', 'Mukherjee', 'Chatterjee',
];

const areas = [
    'Old Rajinder Nagar', 'Karol Bagh', 'Rajinder Nagar', 'Patel Nagar', 'Naraina',
    'Moti Nagar', 'Kirti Nagar', 'Ramesh Nagar', 'Rajouri Garden', 'Tagore Garden',
    'Subhash Nagar', 'Tilak Nagar', 'Janakpuri', 'Vikaspuri', 'Uttam Nagar',
    'Dwarka', 'Palam', 'Mahavir Enclave', 'Dabri', 'Najafgarh',
];

const streets = [
    'Main Road', 'Park Street', 'Station Road', 'Market Road', 'Temple Road',
    'School Road', 'Hospital Road', 'Railway Road', 'Bus Stand Road', 'Metro Station Road',
];

const reviewComments = [
    'Excellent work! Very professional and completed on time.',
    'Highly skilled and reliable. Will hire again.',
    'Great service! Very punctual and thorough.',
    'Outstanding work quality. Highly recommended!',
    'Very professional and courteous. Job well done.',
    'Fantastic service! Exceeded expectations.',
    'Reliable and hardworking. Very satisfied.',
    'Top-notch work! Will definitely call again.',
    'Very skilled and efficient. Great experience.',
    'Exceptional service! Worth every rupee.',
    'Professional and friendly. Highly recommend.',
    'Quick and quality work. Very happy!',
    'Excellent craftsmanship. Very pleased.',
    'Trustworthy and skilled. Great job!',
    'Very good work. Will hire for future projects.',
    'Impressive work! Highly professional.',
    'Reliable and efficient. Excellent service.',
    'Great attention to detail. Very satisfied.',
    'Skilled and courteous. Highly recommended.',
    'Outstanding service! Will use again.',
];

// Generate random coordinates near Old Rajinder Nagar (28.6369° N, 77.1926° E)
function generateNearbyCoordinates(): { lat: number; lng: number } {
    const baseLat = 28.6369;
    const baseLng = 77.1926;
    const radius = 0.05; // ~5km radius

    const lat = baseLat + (Math.random() - 0.5) * radius;
    const lng = baseLng + (Math.random() - 0.5) * radius;

    return { lat, lng };
}

// Generate profile picture URL using UI Avatars
function generateProfilePicture(name: string, index: number): string {
    // Use a mix of UI Avatars and placeholder images
    const useUIAvatar = index % 3 !== 0;

    if (useUIAvatar) {
        const initials = name.split(' ').map(n => n[0]).join('');
        const colors = ['F59E0B', '4A5568', '3B82F6', '10B981', 'EF4444', '8B5CF6', 'EC4899', '14B8A6'];
        const bgColor = colors[index % colors.length];
        return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=${bgColor}&color=fff&size=200&bold=true`;
    } else {
        // Use placeholder images
        const gender = index % 2 === 0 ? 'men' : 'women';
        const imageNum = (index % 70) + 1;
        return `https://randomuser.me/api/portraits/${gender}/${imageNum}.jpg`;
    }
}

// Generate reviews for a worker
function generateReviews(workerId: string, reviewCount: number): Review[] {
    const reviews: Review[] = [];
    const customerNames = firstNames.slice(0, 30);

    for (let i = 0; i < Math.min(reviewCount, 20); i++) {
        const rating = Math.random() > 0.3 ? 5 : Math.random() > 0.5 ? 4 : 3;
        const daysAgo = Math.floor(Math.random() * 180);
        const createdAt = new Date();
        createdAt.setDate(createdAt.getDate() - daysAgo);

        reviews.push({
            id: `review_${workerId}_${i}`,
            gigId: `gig_${workerId}_${i}`,
            customerId: `customer_${i}`,
            workerId: workerId,
            rating: rating,
            comment: reviewComments[Math.floor(Math.random() * reviewComments.length)],
            createdAt: createdAt,
            helpful: Math.floor(Math.random() * 10),
        });
    }

    return reviews;
}

// Generate 500 workers
export function generateMockWorkers(): Worker[] {
    const workers: Worker[] = [];
    const categories = [
        'cleaning', 'plumbing', 'electrical', 'painting', 'carpentry',
        'appliance-repair', 'pest-control', 'gardening', 'moving', 'handyman',
        'beauty', 'tutoring'
    ];

    const skillLevels: Array<'beginner' | 'intermediate' | 'advanced' | 'expert'> =
        ['beginner', 'intermediate', 'advanced', 'expert'];

    for (let i = 0; i < 500; i++) {
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        const name = `${firstName} ${lastName}`;

        const coords = generateNearbyCoordinates();
        const area = areas[Math.floor(Math.random() * areas.length)];
        const street = streets[Math.floor(Math.random() * streets.length)];
        const houseNum = Math.floor(Math.random() * 500) + 1;

        const category = categories[Math.floor(Math.random() * categories.length)];
        const skillLevel = skillLevels[Math.floor(Math.random() * skillLevels.length)];
        const yearsExp = skillLevel === 'beginner' ? Math.floor(Math.random() * 2) :
            skillLevel === 'intermediate' ? Math.floor(Math.random() * 3) + 2 :
                skillLevel === 'advanced' ? Math.floor(Math.random() * 3) + 5 :
                    Math.floor(Math.random() * 5) + 8;

        const baseRating = skillLevel === 'expert' ? 4.5 :
            skillLevel === 'advanced' ? 4.0 :
                skillLevel === 'intermediate' ? 3.5 : 3.0;
        const rating = Math.min(5, baseRating + Math.random() * 0.5);

        const reviewCount = Math.floor(Math.random() * 200) + 10;
        const completedGigs = Math.floor(reviewCount * 1.2);

        const hourlyRate = skillLevel === 'expert' ? Math.floor(Math.random() * 300) + 500 :
            skillLevel === 'advanced' ? Math.floor(Math.random() * 200) + 400 :
                skillLevel === 'intermediate' ? Math.floor(Math.random() * 150) + 300 :
                    Math.floor(Math.random() * 100) + 200;

        const availabilityOptions: Array<'available' | 'busy' | 'offline'> = ['available', 'busy', 'offline'];
        const availability = availabilityOptions[Math.floor(Math.random() * 10) < 7 ? 0 : Math.floor(Math.random() * 2) + 1];

        const joinDaysAgo = Math.floor(Math.random() * 730) + 30;
        const joinedDate = new Date();
        joinedDate.setDate(joinedDate.getDate() - joinDaysAgo);

        const languages = ['Hindi', 'English'];
        if (Math.random() > 0.7) languages.push(['Punjabi', 'Urdu', 'Bengali', 'Tamil'][Math.floor(Math.random() * 4)]);

        const bios = [
            `Experienced ${category} professional with ${yearsExp}+ years in residential and commercial work. Specialized in quality service and customer satisfaction.`,
            `Skilled ${category} expert providing reliable and affordable services. ${yearsExp} years of experience in Delhi NCR.`,
            `Professional ${category} services with focus on quality and timely completion. Trusted by 100+ customers.`,
            `Certified ${category} specialist with ${yearsExp} years experience. Available for emergency and scheduled work.`,
            `Dedicated ${category} professional offering top-quality service at competitive rates. Customer satisfaction guaranteed.`,
        ];

        workers.push({
            id: `worker_${i + 1}`,
            name: name,
            email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
            phone: `+91 ${Math.floor(Math.random() * 9000000000) + 1000000000}`,
            avatar: generateProfilePicture(name, i),
            location: {
                lat: coords.lat,
                lng: coords.lng,
                address: `${houseNum}, ${street}, ${area}`,
                city: 'New Delhi',
                state: 'Delhi',
                pincode: `110${Math.floor(Math.random() * 100)}`,
            },
            skills: [{
                category: category as any,
                level: skillLevel,
                verifiedAt: new Date(joinedDate.getTime() + 7 * 24 * 60 * 60 * 1000),
                yearsOfExperience: yearsExp,
            }],
            rating: Math.round(rating * 10) / 10,
            reviewCount: reviewCount,
            hourlyRate: hourlyRate,
            availability: availability,
            verified: Math.random() > 0.1,
            joinedDate: joinedDate,
            completedGigs: completedGigs,
            bio: bios[Math.floor(Math.random() * bios.length)],
            languages: languages,
        });
    }

    return workers;
}

// Generate and export workers
export const MOCK_WORKERS_500 = generateMockWorkers();

// Export reviews for workers (store separately to avoid huge data)
export function getWorkerReviews(workerId: string): Review[] {
    const worker = MOCK_WORKERS_500.find(w => w.id === workerId);
    if (!worker) return [];
    return generateReviews(workerId, Math.min(worker.reviewCount, 20));
}
