import { create } from 'zustand';
import { MOCK_JOBS } from '@/services/mockData';

export interface Job {
    id: string;
    title: string;
    company: string;
    logo: string;
    location: string;
    type: string;
    salary: string;
    postedAt: string;
    requirements: string[];
    level: string;
    category?: string;
    isNew?: boolean;
    color?: string;
    description?: string;
    // Expanded Fields for Job Details Page
    responsibilities?: string[];
    skills?: string[];
    companyBio?: string;
    industry?: string;
    experience?: string;

    editorialAnalysis?: {
        nutshell: string;
        dailyTasks: string;
        pros: string;
        cons: string;
    };
    growthOpportunities?: {
        skills: string;
        careerPath: string;
        assets: string;
    };
    applicationGuide?: {
        resumeTips: string;
        standoutTips: string;
    };
    remoteReadiness?: {
        perks: string;
        salaryRange: string;
        compensation: string;
        base: string;
        timeZone: string;
    };
}

type UserRole = 'USER' | 'ADMIN';

interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    avatar?: string;
}

interface AppState {
    theme: 'light' | 'dark' | 'system';
    sidebarOpen: boolean;
    toggleSidebar: () => void;
    setSidebarOpen: (open: boolean) => void;

    // Jobs State
    jobs: Job[];
    addJob: (job: Job) => void;
    updateJob: (job: Job) => void;
    deleteJob: (id: string) => void;

    // Mock Auth State
    user: User | null;
    isLoading: boolean;
    login: (role: UserRole) => void;
    logout: () => void;
}

export const useAppStore = create<AppState>((set) => ({
    theme: 'system',
    sidebarOpen: true,
    toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
    setSidebarOpen: (open) => set({ sidebarOpen: open }),

    // Jobs Actions
    jobs: MOCK_JOBS,
    addJob: (job) => set((state) => ({ jobs: [job, ...state.jobs] })),
    updateJob: (updatedJob) => set((state) => ({
        jobs: state.jobs.map((job) => (job.id === updatedJob.id ? updatedJob : job))
    })),
    deleteJob: (id) => set((state) => ({
        jobs: state.jobs.filter((job) => job.id !== id)
    })),

    // Mock Auth
    user: null,
    isLoading: false,
    login: (role: UserRole) => {
        set({ isLoading: true });
        setTimeout(() => {
            set({
                user: {
                    id: role === 'ADMIN' ? 'admin-1' : 'user-1',
                    name: role === 'ADMIN' ? 'Admin User' : 'John Doe',
                    email: role === 'ADMIN' ? 'admin@example.com' : 'user@example.com',
                    role: role,
                    avatar: 'https://github.com/shadcn.png',
                },
                isLoading: false,
            });
        }, 1000);
    },
    logout: () => set({ user: null }),
}));
