import { Request, Response } from 'express';
import { UserService } from '../services/userService';
import { CreateUserRequest, UserFilters } from '../../../types';

const userService = new UserService();

export const createUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const userData: CreateUserRequest = req.body;

        // Basic validation
        if (!userData.name || !userData.email || !userData.birthdate) {
            res.status(400).json({
                success: false,
                message: 'Name, email, and birthdate are required'
            });
            return;
        }

        const user = await userService.createUser(userData);

        res.status(201).json({
            success: true,
            message: 'User created successfully',
            data: user
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.message || 'Failed to create user'
        });
    }
};

export const getUserById = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const user = await userService.getUserById(id);

        if (!user) {
            res.status(404).json({
                success: false,
                message: 'User not found'
            });
            return;
        }

        res.status(200).json({
            success: true,
            data: user
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.message || 'Failed to get user'
        });
    }
};

export const getUsers = async (req: Request, res: Response): Promise<void> => {
    try {
        const filters: UserFilters = {
            name: req.query.name as string,
            email: req.query.email as string,
            birthdate: req.query.birthdate as string
        };

        // Remove undefined values
        Object.keys(filters).forEach(key => {
            if (filters[key as keyof UserFilters] === undefined) {
                delete filters[key as keyof UserFilters];
            }
        });

        const users = await userService.getUsers(filters);

        res.status(200).json({
            success: true,
            count: users.length,
            data: users
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message || 'Failed to get users'
        });
    }
};
