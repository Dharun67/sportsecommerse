import mongoose, { Schema, Model } from 'mongoose';

interface Wishlist {
  userId: string;
  productIds: string[];
}

const WishlistSchema = new Schema<Wishlist>({
  userId: { type: String, required: true, unique: true },
  productIds: [{ type: String }]
});

const WishlistModel: Model<Wishlist> = mongoose.models.Wishlist || mongoose.model<Wishlist>('Wishlist', WishlistSchema);

export default WishlistModel;
