import { Request, Response } from 'express';
import { JobService } from '../services/jobService';
import { CreateJobRequest, JobFilters } from '../../../types';

const jobService = new JobService();

export const createJob = async (req: Request, res: Response): Promise<void> => {
    try {
        const jobData: CreateJobRequest = req.body;

        // Basic validation
        if (!jobData.title || !jobData.description || !jobData.company || !jobData.author) {
            res.status(400).json({
                success: false,
                message: 'Title, description, company, and author are required'
            });
            return;
        }

        const job = await jobService.createJob(jobData);

        res.status(201).json({
            success: true,
            message: 'Job created successfully',
            data: job
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.message || 'Failed to create job'
        });
    }
};

export const deleteJob = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const deletedJob = await jobService.deleteJob(id);

        if (!deletedJob) {
            res.status(404).json({
                success: false,
                message: 'Job not found'
            });
            return;
        }

        res.status(200).json({
            success: true,
            message: 'Job deleted successfully',
            data: deletedJob
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.message || 'Failed to delete job'
        });
    }
};

export const getJobs = async (req: Request, res: Response): Promise<void> => {
    try {
        const filters: JobFilters = {
            title: req.query.title as string,
            author: req.query.author as string,
            tags: req.query.tags ? (Array.isArray(req.query.tags) ? req.query.tags as string[] : [req.query.tags as string]) : undefined
        };

        // Remove undefined values
        Object.keys(filters).forEach(key => {
            if (filters[key as keyof JobFilters] === undefined) {
                delete filters[key as keyof JobFilters];
            }
        });

        const jobs = await jobService.getJobs(filters);

        res.status(200).json({
            success: true,
            count: jobs.length,
            data: jobs
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message || 'Failed to get jobs'
        });
    }
};
