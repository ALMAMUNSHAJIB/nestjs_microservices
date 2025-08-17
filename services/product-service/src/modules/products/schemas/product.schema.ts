
import { prop, getModelForClass } from '@typegoose/typegoose';

export class Product {
  @prop({ required: true })
  title: string;

  @prop()
  description?: string;

  @prop({ required: true })
  price: number;

  @prop()
  ownerId?: string;
}

export const ProductModel = getModelForClass(Product);
