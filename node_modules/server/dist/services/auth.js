"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const client_1 = require("@prisma/client");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const prisma = new client_1.PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
class AuthService {
    static async login(username, password) {
        const user = await prisma.user.findUnique({
            where: { username }
        });
        if (!user) {
            throw new Error('User not found');
        }
        const validPassword = await bcryptjs_1.default.compare(password, user.password);
        if (!validPassword) {
            throw new Error('Invalid password');
        }
        // Check if user is admin
        if (user.role !== client_1.Role.ADMIN) {
            throw new Error('Access denied. Admin privileges required.');
        }
        const token = jsonwebtoken_1.default.sign({ id: user.id, username: user.username, role: user.role }, JWT_SECRET, { expiresIn: '1d' });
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
    async createUser(data) {
        const hashedPassword = await bcryptjs_1.default.hash(data.password, 10);
        return prisma.user.create({
            data: {
                ...data,
                password: hashedPassword,
            },
        });
    }
    static async initializeAdmin(customCredentials) {
        try {
            // Check if admin exists
            const adminExists = await prisma.user.findFirst({
                where: { role: client_1.Role.ADMIN }
            });
            if (!adminExists) {
                // Use custom credentials if provided, otherwise use defaults
                const adminData = customCredentials || {
                    username: 'admin',
                    password: 'admin123',
                    email: 'admin@example.com'
                };
                // Create admin user
                const hashedPassword = await bcryptjs_1.default.hash(adminData.password, 10);
                await prisma.user.create({
                    data: {
                        username: adminData.username,
                        email: adminData.email,
                        password: hashedPassword,
                        role: client_1.Role.ADMIN
                    }
                });
                console.log('Admin user created successfully');
                console.log(`Username: ${adminData.username}`);
                console.log('Please save these credentials in a secure place.');
            }
            else {
                console.log('Admin user already exists');
            }
        }
        catch (error) {
            console.error('Error initializing admin:', error);
            throw error;
        }
    }
    async createAdmin(credentials) {
        const { username, password } = credentials;
        // Check if username exists
        const existingUser = await prisma.user.findUnique({
            where: { username }
        });
        if (existingUser) {
            throw new Error('Username already exists');
        }
        // Create new admin user
        const hashedPassword = await bcryptjs_1.default.hash(password, 10);
        const user = await prisma.user.create({
            data: {
                username,
                email: `${username}@example.com`, // Generate a default email
                password: hashedPassword,
                role: client_1.Role.ADMIN
            }
        });
        return {
            id: user.id,
            username: user.username,
            role: user.role
        };
    }
    static async changePassword(userId, currentPassword, newPassword) {
        const user = await prisma.user.findUnique({
            where: { id: userId }
        });
        if (!user) {
            throw new Error('User not found');
        }
        // Verify current password
        const validPassword = await bcryptjs_1.default.compare(currentPassword, user.password);
        if (!validPassword) {
            throw new Error('Current password is incorrect');
        }
        // Update to new password
        const hashedPassword = await bcryptjs_1.default.hash(newPassword, 10);
        await prisma.user.update({
            where: { id: userId },
            data: { password: hashedPassword }
        });
        return { message: 'Password updated successfully' };
    }
}
exports.AuthService = AuthService;
