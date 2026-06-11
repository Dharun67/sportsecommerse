import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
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

    let cart = await CartModel.findOne({ userId: user.userId });
    
    if (!cart) {
      cart = await CartModel.create({ userId: user.userId, items: [] });
    }

    const itemsWithProducts = await Promise.all(
      cart.items.map(async (item: any) => {
        const product = await ProductModel.findById(item.productId);
        return { ...item.toObject(), product };
      })
    );

    return NextResponse.json({ cart: { ...cart.toObject(), items: itemsWithProducts } });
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

    const { productId, quantity } = await req.json();

    let cart = await CartModel.findOne({ userId: user.userId });
    
    if (!cart) {
      cart = await CartModel.create({ userId: user.userId, items: [] });
    }

    const existingItem = cart.items.find((item: any) => item.productId === productId);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({ productId, quantity });
    }

    await cart.save();

    return NextResponse.json({ success: true, cart });
  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    await connectDB();
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const productId = searchParams.get('productId');

    const cart = await CartModel.findOne({ userId: user.userId });
    
    if (cart) {
      cart.items = cart.items.filter((item: any) => item.productId !== productId);
      await cart.save();
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
