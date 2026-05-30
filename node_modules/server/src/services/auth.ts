import { PrismaClient, User, Role } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { AppError } from '../middleware/error.js';

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    username: string;
    email: string;
    role: Role;
  };
}

export class AuthService {
  static async login(username: string, password: string): Promise<AuthResponse> {
    const user = await prisma.user.findUnique({
      where: { username }
    });

    if (!user) {
      throw new Error('User not found');
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      throw new Error('Invalid password');
    }

    // Check if user is admin
    if (user.role !== Role.ADMIN) {
      throw new Error('Access denied. Admin privileges required.');
    }

    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: '1d' }
    );

    return {
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role
      }
    };
  }

  async createUser(data: {
    username: string;
    email: string;
    password: string;
    role?: Role;
  }): Promise<User> {
    const hashedPassword = await bcrypt.hash(data.password, 10);

    return prisma.user.create({
      data: {
        ...data,
        password: hashedPassword,
      },
    });
  }

  static async initializeAdmin(customCredentials?: { username: string; password: string; email: string }) {
    try {
      // Check if admin exists
      const adminExists = await prisma.user.findFirst({
        where: { role: Role.ADMIN }
      });

      if (!adminExists) {
        // Use custom credentials if provided, otherwise use defaults
        const adminData = customCredentials || {
          username: 'admin',
          password: 'admin123',
          email: 'admin@example.com'
        };

        // Create admin user
        const hashedPassword = await bcrypt.hash(adminData.password, 10);
        await prisma.user.create({
          data: {
            username: adminData.username,
            email: adminData.email,
            password: hashedPassword,
            role: Role.ADMIN
          }
        });
        console.log('Admin user created successfully');
        console.log(`Username: ${adminData.username}`);
        console.log('Please save these credentials in a secure place.');
      } else {
        console.log('Admin user already exists');
      }
    } catch (error) {
      console.error('Error initializing admin:', error);
      throw error;
    }
  }

  async createAdmin(credentials: LoginCredentials) {
    const { username, password } = credentials;

    // Check if username exists
    const existingUser = await prisma.user.findUnique({
      where: { username }
    });

    if (existingUser) {
      throw new Error('Username already exists');
    }

    // Create new admin user
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        username,
        email: `${username}@example.com`, // Generate a default email
        password: hashedPassword,
        role: Role.ADMIN
      }
    });

    return {
      id: user.id,
      username: user.username,
      role: user.role
    };
  }

  static async changePassword(userId: string, currentPassword: string, newPassword: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId }
    });

    if (!user) {
      throw new Error('User not found');
    }

    // Verify current password
    const validPassword = await bcrypt.compare(currentPassword, user.password);
    if (!validPassword) {
      throw new Error('Current password is incorrect');
    }

    // Update to new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await prisma.user.update({
      where: { id: userId },
      data: { password: hashedPassword }
    });

    return { message: 'Password updated successfully' };
  }
} 