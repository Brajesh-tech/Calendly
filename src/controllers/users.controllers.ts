import type { Request, Response } from 'express';
import { findAllUsers as findAllUsersService } from '../services/users.service.js';

export async function findAllUsers(req: Request, res: Response) {
  try {
    const users = await findAllUsersService();
    res.status(200).json(users);
  } catch (error) {
    console.error('Failed to fetch users:', error);
    res.status(500).json({ message: 'Failed to fetch users' });
  }
}