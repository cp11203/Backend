import Job from '../../../models/Job';
import { IJob, CreateJobRequest, JobFilters } from '../../../types';

export class JobService {
    async createJob(jobData: CreateJobRequest): Promise<IJob> {
        try {
            const job = new Job({
                title: jobData.title,
                description: jobData.description,
                company: jobData.company,
                tags: jobData.tags,
                author: jobData.author,
                salary: jobData.salary
            });

            return await job.save();
        } catch (error) {
            throw error;
        }
    }

    async deleteJob(id: string): Promise<IJob | null> {
        try {
            return await Job.findByIdAndDelete(id);
        } catch (error) {
            throw new Error('Invalid job ID format');
        }
    }

    async getJobs(filters: JobFilters): Promise<IJob[]> {
        const query: any = {};

        if (filters.title) {
            query.title = { $regex: filters.title, $options: 'i' };
        }

        if (filters.author) {
            query.author = { $regex: filters.author, $options: 'i' };
        }

        if (filters.tags && filters.tags.length > 0) {
            query.tags = { $in: filters.tags };
        }

        return await Job.find(query).sort({ createdAt: -1 });
    }
}
