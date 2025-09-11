import { verifyJwt } from '../utils/jwt.js';
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
export async function requireAuth(req, res, next) {
    const token = req.cookies?.token;
    if (!token)
        return res.status(401).json({ error: 'Unauthorized' });
    try {
        const data = verifyJwt(token);
        const user = await prisma.user.findUnique({ where: { id: data.id } });
        if (!user)
            return res.status(401).json({ error: 'Invalid token' });
        req.user = user;
        next();
    }
    catch {
        return res.status(401).json({ error: 'Unauthorized' });
    }
}
