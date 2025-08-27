import { Router } from 'express';
import { createEvent, getAllEvents, deleteEvent } from '../controllers/eventController';

const router = Router();

// POST /events - Create an event
router.post('/', createEvent);

// GET /events - Get all events
router.get('/', getAllEvents);

// DELETE /events/:id - Delete an event
router.delete('/:id', deleteEvent);

export default router;
