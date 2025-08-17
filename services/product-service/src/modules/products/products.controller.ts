
import { Controller, Post, Body, Get, Headers, UnauthorizedException } from '@nestjs/common';
import { ProductsService } from './products.service';
import * as jwt from 'jsonwebtoken';

@Controller('products')
export class ProductsController {
  constructor(private svc: ProductsService) {}

  @Post()
  async create(@Body() body: any, @Headers('authorization') auth?: string) {
    if (!auth) throw new UnauthorizedException('Missing token');
    const token = auth.replace('Bearer ', '');
    try {
      const decoded: any = jwt.verify(token, process.env.JWT_SECRET || 'supersecret_dev_key');
      body.ownerId = decoded.sub;
    } catch (e) {
      throw new UnauthorizedException('Invalid token');
    }
    const created = await this.svc.create(body);
    return created;
  }

  @Get()
  async list() {
    return this.svc.findAll();
  }
}
