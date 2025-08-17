
import { Controller, Post, Body, Req, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private svc: AuthService) {}

  @Post('register')
  async register(@Body() body: any) {
    return this.svc.register(body.email, body.password, body.name);
  }

  @Post('login')
  async login(@Body() body: any) {
    return this.svc.login(body.email, body.password);
  }

  @Post('refresh')
  async refresh(@Body() body: any) {
    const payload = body; // { userId, refreshToken }
    if (!payload.userId || !payload.refreshToken) throw new UnauthorizedException();
    return this.svc.refreshTokens(payload.userId, payload.refreshToken);
  }

  @Post('logout')
  async logout(@Body() body: any) {
    await this.svc.logout(body.userId);
    return { ok: true };
  }
}
