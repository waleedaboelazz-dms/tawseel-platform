import { IsNotEmpty, IsString, IsArray, IsNumber, IsOptional, IsObject } from 'class-validator';

export class CreateOrderDto {
  @IsString()
  @IsNotEmpty()
  customerId: string;

  @IsString()
  @IsNotEmpty()
  pickupAddress: string;

  @IsString()
  @IsNotEmpty()
  deliveryAddress: string;

  @IsArray()
  @IsNotEmpty()
  items: {
    name: string;
    quantity: number;
    price: number;
  }[];

  @IsNumber()
  @IsNotEmpty()
  totalAmount: number;

  @IsObject()
  @IsOptional()
  specialInstructions?: {
    fragile: boolean;
    contactless: boolean;
    notes?: string;
  };
}
