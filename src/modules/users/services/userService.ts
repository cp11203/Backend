import User from '../../../models/User';
import { IUser, CreateUserRequest, UserFilters } from '../../../types';

export class UserService {
    async createUser(userData: CreateUserRequest): Promise<IUser> {
        try {
            const user = new User({
                name: userData.name,
                email: userData.email,
                birthdate: new Date(userData.birthdate)
            });

            return await user.save();
        } catch (error: any) {
            if (error.code === 11000) {
                throw new Error('Email already exists');
            }
            throw error;
        }
    }

    async getUserById(id: string): Promise<IUser | null> {
        try {
            return await User.findById(id);
        } catch (error) {
            throw new Error('Invalid user ID format');
        }
    }

    async getUsers(filters: UserFilters): Promise<IUser[]> {
        const query: any = {};

        if (filters.name) {
            query.name = { $regex: filters.name, $options: 'i' };
        }

        if (filters.email) {
            query.email = { $regex: filters.email, $options: 'i' };
        }

        if (filters.birthdate) {
            const date = new Date(filters.birthdate);
            const nextDay = new Date(date);
            nextDay.setDate(date.getDate() + 1);

            query.birthdate = {
                $gte: date,
                $lt: nextDay
            };
        }

        return await User.find(query).sort({ createdAt: -1 });
    }
}
