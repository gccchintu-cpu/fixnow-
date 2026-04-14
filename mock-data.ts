// Mock data store for demo purposes
// In a real app, this would be stored in a database

export type UserRole = "customer" | "worker";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  bio?: string;
  skills?: string[];
  experience?: string;
  hourlyRate?: number;
  rating?: number;
  totalReviews?: number;
  completedJobs?: number;
  createdAt: string;
}

export interface Job {
  id: string;
  customerId: string;
  customerName: string;
  title: string;
  description: string;
  category: string;
  budget: number;
  location: string;
  images: string[];
  status: "open" | "in_progress" | "completed" | "cancelled";
  assignedWorkerId?: string;
  assignedWorkerName?: string;
  createdAt: string;
  completedAt?: string;
}

export interface Proposal {
  id: string;
  jobId: string;
  workerId: string;
  workerName: string;
  workerAvatar?: string;
  workerRating?: number;
  workerCompletedJobs?: number;
  price: number;
  estimatedTime: string;
  coverLetter: string;
  status: "pending" | "accepted" | "rejected";
  createdAt: string;
}

export interface Review {
  id: string;
  jobId: string;
  reviewerId: string;
  reviewerName: string;
  revieweeId: string;
  revieweeName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

// Sample categories
export const categories = [
  "Plumbing",
  "Electrical",
  "Cleaning",
  "Painting",
  "Gardening",
  "Moving",
  "Carpentry",
  "HVAC",
  "Appliance Repair",
  "General Handyman",
];

// Mock users
export const mockUsers: User[] = [
  {
    id: "customer-1",
    email: "john@example.com",
    name: "John Smith",
    role: "customer",
    avatar: "/avatars/john.jpg",
    createdAt: "2024-01-15",
  },
  {
    id: "customer-2",
    email: "sarah@example.com",
    name: "Sarah Johnson",
    role: "customer",
    avatar: "/avatars/sarah.jpg",
    createdAt: "2024-02-20",
  },
  {
    id: "worker-1",
    email: "mike@example.com",
    name: "Mike Wilson",
    role: "worker",
    avatar: "/avatars/mike.jpg",
    bio: "Professional plumber with 10+ years of experience. Licensed and insured.",
    skills: ["Plumbing", "Pipe Repair", "Water Heater Installation"],
    experience: "10 years",
    hourlyRate: 65,
    rating: 4.8,
    totalReviews: 127,
    completedJobs: 156,
    createdAt: "2023-06-10",
  },
  {
    id: "worker-2",
    email: "lisa@example.com",
    name: "Lisa Chen",
    role: "worker",
    avatar: "/avatars/lisa.jpg",
    bio: "Expert electrician specializing in residential and commercial work.",
    skills: ["Electrical", "Wiring", "Panel Upgrades", "Lighting"],
    experience: "8 years",
    hourlyRate: 75,
    rating: 4.9,
    totalReviews: 89,
    completedJobs: 112,
    createdAt: "2023-08-22",
  },
  {
    id: "worker-3",
    email: "carlos@example.com",
    name: "Carlos Rodriguez",
    role: "worker",
    avatar: "/avatars/carlos.jpg",
    bio: "Reliable handyman for all your home improvement needs.",
    skills: ["General Handyman", "Carpentry", "Painting", "Drywall"],
    experience: "15 years",
    hourlyRate: 55,
    rating: 4.7,
    totalReviews: 203,
    completedJobs: 245,
    createdAt: "2023-03-05",
  },
  {
    id: "worker-4",
    email: "emma@example.com",
    name: "Emma Davis",
    role: "worker",
    avatar: "/avatars/emma.jpg",
    bio: "Professional cleaning service - residential and commercial.",
    skills: ["Cleaning", "Deep Cleaning", "Move-out Cleaning", "Office Cleaning"],
    experience: "6 years",
    hourlyRate: 40,
    rating: 4.9,
    totalReviews: 156,
    completedJobs: 189,
    createdAt: "2023-09-15",
  },
];

// Mock jobs
export const mockJobs: Job[] = [
  {
    id: "job-1",
    customerId: "customer-1",
    customerName: "John Smith",
    title: "Fix leaking kitchen faucet",
    description: "My kitchen faucet has been leaking for a few days. Need someone to come and fix it ASAP. The leak is from the base of the faucet when water is running.",
    category: "Plumbing",
    budget: 150,
    location: "Downtown, Seattle",
    images: ["/images/jobs/leaky-faucet.jpg"],
    status: "open",
    createdAt: "2024-03-10",
  },
  {
    id: "job-2",
    customerId: "customer-1",
    customerName: "John Smith",
    title: "Install new electrical outlets",
    description: "Looking to have 3 new electrical outlets installed in my home office. Need proper grounding and code-compliant installation.",
    category: "Electrical",
    budget: 200,
    location: "Capitol Hill, Seattle",
    images: ["/images/jobs/electrical-outlet.jpg"],
    status: "in_progress",
    assignedWorkerId: "worker-2",
    assignedWorkerName: "Lisa Chen",
    createdAt: "2024-03-08",
  },
  {
    id: "job-3",
    customerId: "customer-2",
    customerName: "Sarah Johnson",
    title: "Deep clean 2-bedroom apartment",
    description: "Moving out of my apartment and need a thorough deep clean. Includes kitchen, 2 bathrooms, living room, and 2 bedrooms. Approximately 1,100 sq ft.",
    category: "Cleaning",
    budget: 250,
    location: "Ballard, Seattle",
    images: ["/images/jobs/house-cleaning.jpg"],
    status: "open",
    createdAt: "2024-03-09",
  },
  {
    id: "job-4",
    customerId: "customer-2",
    customerName: "Sarah Johnson",
    title: "Repair backyard fence",
    description: "Several fence boards are broken and need replacement. About 15 feet of fencing needs repair. Looking for a clean, professional job.",
    category: "Carpentry",
    budget: 400,
    location: "Fremont, Seattle",
    images: ["/images/jobs/fence-repair.jpg"],
    status: "completed",
    assignedWorkerId: "worker-3",
    assignedWorkerName: "Carlos Rodriguez",
    createdAt: "2024-02-25",
    completedAt: "2024-03-01",
  },
  {
    id: "job-5",
    customerId: "customer-1",
    customerName: "John Smith",
    title: "Repair broken garbage disposal",
    description: "Garbage disposal stopped working. Makes a humming noise but blades don't spin. May need replacement if not repairable.",
    category: "Plumbing",
    budget: 180,
    location: "Queen Anne, Seattle",
    images: ["/images/jobs/leaky-faucet.jpg"],
    status: "open",
    createdAt: "2024-03-11",
  },
];

// Mock proposals
export const mockProposals: Proposal[] = [
  {
    id: "proposal-1",
    jobId: "job-1",
    workerId: "worker-1",
    workerName: "Mike Wilson",
    workerAvatar: "/avatars/mike.jpg",
    workerRating: 4.8,
    workerCompletedJobs: 156,
    price: 120,
    estimatedTime: "1-2 hours",
    coverLetter: "Hi John, I can fix your leaking faucet quickly and efficiently. I have extensive experience with all types of faucet repairs. I can come by this week at your convenience.",
    status: "pending",
    createdAt: "2024-03-10",
  },
  {
    id: "proposal-2",
    jobId: "job-1",
    workerId: "worker-3",
    workerName: "Carlos Rodriguez",
    workerAvatar: "/avatars/carlos.jpg",
    workerRating: 4.7,
    workerCompletedJobs: 245,
    price: 100,
    estimatedTime: "1 hour",
    coverLetter: "Hello! I can help with your faucet issue. I do plumbing work regularly and this sounds like a straightforward fix. Available tomorrow morning.",
    status: "pending",
    createdAt: "2024-03-10",
  },
  {
    id: "proposal-3",
    jobId: "job-2",
    workerId: "worker-2",
    workerName: "Lisa Chen",
    workerAvatar: "/avatars/lisa.jpg",
    workerRating: 4.9,
    workerCompletedJobs: 112,
    price: 175,
    estimatedTime: "2-3 hours",
    coverLetter: "I specialize in ceiling fan installations. Since you already have the electrical box in place, this should be a smooth installation. I ensure all connections are secure and test everything before leaving.",
    status: "accepted",
    createdAt: "2024-03-08",
  },
  {
    id: "proposal-4",
    jobId: "job-3",
    workerId: "worker-4",
    workerName: "Emma Davis",
    workerAvatar: "/avatars/emma.jpg",
    workerRating: 4.9,
    workerCompletedJobs: 189,
    price: 220,
    estimatedTime: "4-5 hours",
    coverLetter: "Hi Sarah! I specialize in move-out deep cleans. I bring all my own professional-grade cleaning supplies and equipment. I guarantee you'll get your deposit back!",
    status: "pending",
    createdAt: "2024-03-09",
  },
  {
    id: "proposal-5",
    jobId: "job-5",
    workerId: "worker-1",
    workerName: "Mike Wilson",
    workerAvatar: "/avatars/mike.jpg",
    workerRating: 4.8,
    workerCompletedJobs: 156,
    price: 150,
    estimatedTime: "1-2 hours",
    coverLetter: "I can diagnose and fix your garbage disposal. In many cases, these can be repaired without replacement. If a new unit is needed, I can install it at an additional cost for parts.",
    status: "pending",
    createdAt: "2024-03-11",
  },
];

// Mock reviews
export const mockReviews: Review[] = [
  {
    id: "review-1",
    jobId: "job-4",
    reviewerId: "customer-2",
    reviewerName: "Sarah Johnson",
    revieweeId: "worker-3",
    revieweeName: "Carlos Rodriguez",
    rating: 5,
    comment: "Carlos did an amazing job painting my living room! He was professional, clean, and the finish looks perfect. Highly recommend!",
    createdAt: "2024-03-02",
  },
  {
    id: "review-2",
    jobId: "job-4",
    reviewerId: "worker-3",
    reviewerName: "Carlos Rodriguez",
    revieweeId: "customer-2",
    revieweeName: "Sarah Johnson",
    rating: 5,
    comment: "Great customer to work with. Clear communication and had everything ready when I arrived.",
    createdAt: "2024-03-02",
  },
];

// Helper functions for state management
export function getJobsByStatus(jobs: Job[], status: Job["status"]) {
  return jobs.filter((job) => job.status === status);
}

export function getJobsByCustomer(jobs: Job[], customerId: string) {
  return jobs.filter((job) => job.customerId === customerId);
}

export function getJobsByWorker(jobs: Job[], workerId: string) {
  return jobs.filter((job) => job.assignedWorkerId === workerId);
}

export function getProposalsByJob(proposals: Proposal[], jobId: string) {
  return proposals.filter((proposal) => proposal.jobId === jobId);
}

export function getProposalsByWorker(proposals: Proposal[], workerId: string) {
  return proposals.filter((proposal) => proposal.workerId === workerId);
}

export function getReviewsForUser(reviews: Review[], userId: string) {
  return reviews.filter((review) => review.revieweeId === userId);
}

export function generateId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}
