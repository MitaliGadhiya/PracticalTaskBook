import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { injectable } from 'inversify'; // 1. Import injectable
import { BaseMiddleware } from 'inversify-express-utils';
import { UserModel } from '../models';

export interface AuthRequest extends Request {
  user?: any;
}

const secretKey = 'Mitali@321';

@injectable() 
export class Auth extends BaseMiddleware {
  public async handler(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const authHeader = req.headers.authorization;

      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        res.status(401).json({ message: 'Unauthorized: No token provided' });
        return;
      }

      const token = authHeader.split(' ')[1];
      const decoded = jwt.verify(token, secretKey) as { email: string };
      const user = await UserModel.findOne({ email: decoded.email });

      if (!user) {
        res.status(401).json({ message: 'Unauthorized: User does not exist' });
        return;
      }

      req.user = user;
      next();
    } catch (error) {
      res.status(403).json({ message: 'Forbidden: Invalid or expired token' });
    }
  }
}
