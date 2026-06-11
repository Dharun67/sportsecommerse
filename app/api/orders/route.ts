import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import OrderModel from '@/models/Order';
import CartModel from '@/models/Cart';
import ProductModel from '@/models/Product';
import { getCurrentUser } from '@/lib/auth';

export async function GET() {
  try {
    await connectDB();
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const orders = await OrderModel.find({ userId: user.userId }).sort({ createdAt: -1 });

    return NextResponse.json({ orders });
  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { shippingAddress } = await req.json();

    const cart = await CartModel.findOne({ userId: user.userId });
    
    if (!cart || cart.items.length === 0) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 });
    }

    let total = 0;
    for (const item of cart.items) {
      const product = await ProductModel.findById(item.productId);
      if (product) {
        total += product.price * item.quantity;
      }
    }

    const order = await OrderModel.create({
      userId: user.userId,
      items: cart.items,
      total,
      shippingAddress,
      status: 'pending'
    });

    cart.items = [];
    await cart.save();

    return NextResponse.json({ success: true, order });
  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
