import mongoose, { Schema, Model } from 'mongoose';

interface Review {
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

const ReviewSchema = new Schema<Review>({
  productId: { type: String, required: true },
  userId: { type: String, required: true },
  userName: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const ReviewModel: Model<Review> = mongoose.models.Review || mongoose.model<Review>('Review', ReviewSchema);

export default ReviewModel;
