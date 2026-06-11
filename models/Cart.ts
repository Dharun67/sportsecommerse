import mongoose, { Schema, Model } from 'mongoose';
import { Cart } from '@/types';

const CartSchema = new Schema<Cart>({
  userId: { type: String, required: true },
  items: [{
    productId: { type: String, required: true },
    quantity: { type: Number, required: true, default: 1 }
  }]
});

const CartModel: Model<Cart> = mongoose.models.Cart || mongoose.model<Cart>('Cart', CartSchema);

export default CartModel;
