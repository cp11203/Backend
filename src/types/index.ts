import { Document } from 'mongoose';

// User interfaces
export interface IUser extends Document {
    name: string;
    email: string;
    birthdate: Date;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreateUserRequest {
    name: string;
    email: string;
    birthdate: string;
}

export interface UserFilters {
    name?: string;
    email?: string;
    birthdate?: string;
}

// Event interfaces
export interface IEvent extends Document {
    title: string;
    description: string;
    date: Date;
    location: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreateEventRequest {
    title: string;
    description: string;
    date: string;
    location: string;
}

// Job interfaces
export interface IJob extends Document {
    title: string;
    description: string;
    company: string;
    tags: string[];
    author: string;
    salary?: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreateJobRequest {
    title: string;
    description: string;
    company: string;
    tags: string[];
    author: string;
    salary?: number;
}

export interface JobFilters {
    title?: string;
    tags?: string[];
    author?: string;
}
