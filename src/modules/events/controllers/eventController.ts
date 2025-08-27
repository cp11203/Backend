import { Request, Response } from 'express';
import { EventService } from '../services/eventService';
import { CreateEventRequest } from '../../../types';

const eventService = new EventService();

export const createEvent = async (req: Request, res: Response): Promise<void> => {
    try {
        const eventData: CreateEventRequest = req.body;

        // Basic validation
        if (!eventData.title || !eventData.description || !eventData.date || !eventData.location) {
            res.status(400).json({
                success: false,
                message: 'Title, description, date, and location are required'
            });
            return;
        }

        const event = await eventService.createEvent(eventData);

        res.status(201).json({
            success: true,
            message: 'Event created successfully',
            data: event
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.message || 'Failed to create event'
        });
    }
};

export const getAllEvents = async (req: Request, res: Response): Promise<void> => {
    try {
        const events = await eventService.getAllEvents();

        res.status(200).json({
            success: true,
            count: events.length,
            data: events
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message || 'Failed to get events'
        });
    }
};

export const deleteEvent = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const deletedEvent = await eventService.deleteEvent(id);

        if (!deletedEvent) {
            res.status(404).json({
                success: false,
                message: 'Event not found'
            });
            return;
        }

        res.status(200).json({
            success: true,
            message: 'Event deleted successfully',
            data: deletedEvent
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.message || 'Failed to delete event'
        });
    }
};
