
import { Injectable } from '@nestjs/common';
import { ProductModel } from './schemas/product.schema';

@Injectable()
export class ProductsService {
  async create(data: any) {
    return ProductModel.create(data);
  }

  async findAll() {
    return ProductModel.find().lean();
  }
}
