
import { Injectable } from '@nestjs/common';
import { UserModel } from './schemas/user.schema';
import * as bcrypt from 'bcrypt';
import { Types } from 'mongoose';

@Injectable()
export class UsersService {
  async create(email: string, password: string, name?: string) {
    const hash = await bcrypt.hash(password, 10);
    return UserModel.create({ email, password: hash, name });
  }

  async findByEmail(email: string) {
    return UserModel.findOne({ email }).lean();
  }

  async findById(id: string) {
    if (!Types.ObjectId.isValid(id)) return null;
    return UserModel.findById(id).lean();
  }

  async setRefreshToken(userId: string, hashedToken: string) {
    return UserModel.findByIdAndUpdate(userId, { currentHashedRefreshToken: hashedToken });
  }

  async removeRefreshToken(userId: string) {
    return UserModel.findByIdAndUpdate(userId, { currentHashedRefreshToken: null });
  }

  async validateCredentials(email: string, password: string) {
    const user = await UserModel.findOne({ email });
    if (!user) return null;
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return null;
    return user;
  }
}
