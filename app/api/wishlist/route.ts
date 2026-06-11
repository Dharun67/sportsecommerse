import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { getCurrentUser } from '@/lib/auth';
import mongoose, { Schema, Model } from 'mongoose';

// Inline wishlist model to avoid missing file errors
interface IWishlist {
  userId: string;
  productIds: string[];
}
const WishlistSchema = new Schema<IWishlist>({
  userId: { type: String, required: true, unique: true },
  productIds: [{ type: String }]
});
const WishlistModel: Model<IWishlist> =
  mongoose.models.Wishlist || mongoose.model<IWishlist>('Wishlist', WishlistSchema);

export async function GET() {
  try {
    await connectDB();
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const wishlist = await WishlistModel.findOne({ userId: user.userId });
    return NextResponse.json({ wishlist: wishlist?.productIds || [] });
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { productId } = await req.json();
    let wishlist = await WishlistModel.findOne({ userId: user.userId });
    if (!wishlist) {
      wishlist = await WishlistModel.create({ userId: user.userId, productIds: [productId] });
    } else if (!wishlist.productIds.includes(productId)) {
      wishlist.productIds.push(productId);
      await wishlist.save();
    }
    return NextResponse.json({ success: true, wishlist: wishlist.productIds });
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    await connectDB();
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const productId = searchParams.get('productId');
    const wishlist = await WishlistModel.findOne({ userId: user.userId });
    if (wishlist) {
      wishlist.productIds = wishlist.productIds.filter((id: string) => id !== productId);
      await wishlist.save();
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
