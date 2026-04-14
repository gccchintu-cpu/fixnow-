"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import {
  type User,
  type Job,
  type Proposal,
  type Review,
  mockUsers,
  mockJobs,
  mockProposals,
  mockReviews,
  generateId,
} from "./mock-data";

interface AppContextType {
  // Auth state
  currentUser: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  signup: (name: string, email: string, password: string, role: "customer" | "worker", skills?: string[]) => boolean;
  logout: () => void;
  switchUser: (userId: string) => void;

  // Jobs
  jobs: Job[];
  addJob: (job: Omit<Job, "id" | "createdAt" | "status">) => void;
  updateJob: (jobId: string, updates: Partial<Job>) => void;
  getJobById: (jobId: string) => Job | undefined;

  // Proposals
  proposals: Proposal[];
  addProposal: (proposal: Omit<Proposal, "id" | "createdAt" | "status">) => void;
  acceptProposal: (proposalId: string) => void;
  rejectProposal: (proposalId: string) => void;

  // Reviews
  reviews: Review[];
  addReview: (review: Omit<Review, "id" | "createdAt">) => void;

  // Available users for demo switching
  availableUsers: User[];
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [jobs, setJobs] = useState<Job[]>(mockJobs);
  const [proposals, setProposals] = useState<Proposal[]>(mockProposals);
  const [reviews, setReviews] = useState<Review[]>(mockReviews);

  const login = useCallback((email: string, _password: string) => {
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  }, [users]);

  const signup = useCallback((
    name: string,
    email: string,
    _password: string,
    role: "customer" | "worker",
    skills?: string[]
  ) => {
    const existingUser = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (existingUser) return false;

    const newUser: User = {
      id: generateId(role),
      email,
      name,
      role,
      skills: role === "worker" ? skills : undefined,
      rating: role === "worker" ? 5.0 : undefined,
      totalReviews: role === "worker" ? 0 : undefined,
      completedJobs: role === "worker" ? 0 : undefined,
      createdAt: new Date().toISOString().split("T")[0],
    };

    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    return true;
  }, [users]);

  const logout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  const switchUser = useCallback((userId: string) => {
    const user = users.find((u) => u.id === userId);
    if (user) {
      setCurrentUser(user);
    }
  }, [users]);

  const addJob = useCallback((jobData: Omit<Job, "id" | "createdAt" | "status">) => {
    const newJob: Job = {
      ...jobData,
      id: generateId("job"),
      status: "open",
      createdAt: new Date().toISOString().split("T")[0],
    };
    setJobs((prev) => [newJob, ...prev]);
  }, []);

  const updateJob = useCallback((jobId: string, updates: Partial<Job>) => {
    setJobs((prev) =>
      prev.map((job) => (job.id === jobId ? { ...job, ...updates } : job))
    );
  }, []);

  const getJobById = useCallback((jobId: string) => {
    return jobs.find((job) => job.id === jobId);
  }, [jobs]);

  const addProposal = useCallback((proposalData: Omit<Proposal, "id" | "createdAt" | "status">) => {
    const newProposal: Proposal = {
      ...proposalData,
      id: generateId("proposal"),
      status: "pending",
      createdAt: new Date().toISOString().split("T")[0],
    };
    setProposals((prev) => [newProposal, ...prev]);
  }, []);

  const acceptProposal = useCallback((proposalId: string) => {
    const proposal = proposals.find((p) => p.id === proposalId);
    if (!proposal) return;

    // Update proposal status
    setProposals((prev) =>
      prev.map((p) =>
        p.id === proposalId
          ? { ...p, status: "accepted" as const }
          : p.jobId === proposal.jobId
          ? { ...p, status: "rejected" as const }
          : p
      )
    );

    // Update job status and assign worker
    setJobs((prev) =>
      prev.map((job) =>
        job.id === proposal.jobId
          ? {
              ...job,
              status: "in_progress" as const,
              assignedWorkerId: proposal.workerId,
              assignedWorkerName: proposal.workerName,
            }
          : job
      )
    );
  }, [proposals]);

  const rejectProposal = useCallback((proposalId: string) => {
    setProposals((prev) =>
      prev.map((p) =>
        p.id === proposalId ? { ...p, status: "rejected" as const } : p
      )
    );
  }, []);

  const addReview = useCallback((reviewData: Omit<Review, "id" | "createdAt">) => {
    const newReview: Review = {
      ...reviewData,
      id: generateId("review"),
      createdAt: new Date().toISOString().split("T")[0],
    };
    setReviews((prev) => [newReview, ...prev]);
  }, []);

  return (
    <AppContext.Provider
      value={{
        currentUser,
        isAuthenticated: !!currentUser,
        login,
        signup,
        logout,
        switchUser,
        jobs,
        addJob,
        updateJob,
        getJobById,
        proposals,
        addProposal,
        acceptProposal,
        rejectProposal,
        reviews,
        addReview,
        availableUsers: users,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
