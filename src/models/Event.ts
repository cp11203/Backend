import mongoose, { Schema } from 'mongoose';
import { IEvent } from '../types';

const EventSchema: Schema = new Schema(
    {
        title: {
            type: String,
            required: [true, 'Title is required'],
            trim: true,
            maxlength: [200, 'Title cannot exceed 200 characters']
        },
        description: {
            type: String,
            required: [true, 'Description is required'],
            trim: true,
            maxlength: [1000, 'Description cannot exceed 1000 characters']
        },
        date: {
            type: Date,
            required: [true, 'Event date is required']
        },
        location: {
            type: String,
            required: [true, 'Location is required'],
            trim: true,
            maxlength: [200, 'Location cannot exceed 200 characters']
        }
    },
    {
        timestamps: true
    }
);

export default mongoose.model<IEvent>('Event', EventSchema);
