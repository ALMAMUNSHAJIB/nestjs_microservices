
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import * as jwt from 'jsonwebtoken';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private usersService: UsersService) {}

  async register(email: string, password: string, name?: string) {
    const existing = await this.usersService.findByEmail(email);
    if (existing) throw new Error('Email already in use');
    const user = await this.usersService.create(email, password, name);
    return { id: user._id, email: user.email, name: user.name };
  }

  async login(email: string, password: string) {
    const user = await this.usersService.validateCredentials(email, password);
    if (!user) throw new UnauthorizedException('Invalid credentials');
    const accessToken = jwt.sign({ sub: user._id, email: user.email, role: user.role }, process.env.JWT_SECRET || 'secret', { expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN || '15m' });
    const refreshToken = jwt.sign({ sub: user._id }, process.env.JWT_REFRESH_SECRET || 'refreshsecret', { expiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN || '7d' });
    const hashedRefresh = await bcrypt.hash(refreshToken, 10);
    await this.usersService.setRefreshToken(user._id, hashedRefresh);
    return { accessToken, refreshToken, user: { id: user._id, email: user.email, role: user.role } };
  }

  async refreshTokens(userId: string, refreshToken: string) {
    const user = await this.usersService.findById(userId) as any;
    if (!user || !user.currentHashedRefreshToken) throw new UnauthorizedException('Access denied');
    const isMatch = await bcrypt.compare(refreshToken, user.currentHashedRefreshToken);
    if (!isMatch) throw new UnauthorizedException('Invalid refresh token');
    const accessToken = jwt.sign({ sub: user._id, email: user.email, role: user.role }, process.env.JWT_SECRET || 'secret', { expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN || '15m' });
    const newRefresh = jwt.sign({ sub: user._id }, process.env.JWT_REFRESH_SECRET || 'refreshsecret', { expiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN || '7d' });
    const hashed = await bcrypt.hash(newRefresh, 10);
    await this.usersService.setRefreshToken(user._id, hashed);
    return { accessToken, refreshToken: newRefresh };
  }

  async logout(userId: string) {
    await this.usersService.removeRefreshToken(userId);
  }

  verifyAccessToken(token: string) {
    try {
      return jwt.verify(token, process.env.JWT_SECRET || 'secret');
    } catch (e) {
      return null;
    }
  }
}
