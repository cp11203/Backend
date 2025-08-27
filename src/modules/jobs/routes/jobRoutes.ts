import { Router } from 'express';
import { createJob, deleteJob, getJobs } from '../controllers/jobController';

const router = Router();

// POST /jobs - Create a job post
router.post('/', createJob);

// DELETE /jobs/:id - Delete a job post
router.delete('/:id', deleteJob);

// GET /jobs - Filter job posts by name, tags, and author
router.get('/', getJobs);

export default router;
