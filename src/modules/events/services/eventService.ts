import Event from '../../../models/Event';
import { IEvent, CreateEventRequest } from '../../../types';

export class EventService {
    async createEvent(eventData: CreateEventRequest): Promise<IEvent> {
        try {
            const event = new Event({
                title: eventData.title,
                description: eventData.description,
                date: new Date(eventData.date),
                location: eventData.location
            });

            return await event.save();
        } catch (error) {
            throw error;
        }
    }

    async getAllEvents(): Promise<IEvent[]> {
        return await Event.find().sort({ date: 1 });
    }

    async deleteEvent(id: string): Promise<IEvent | null> {
        try {
            return await Event.findByIdAndDelete(id);
        } catch (error) {
            throw new Error('Invalid event ID format');
        }
    }
}
