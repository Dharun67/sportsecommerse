import mongoose, { Schema, Model } from 'mongoose';
import { Category } from '@/types';

const CategorySchema = new Schema<Category>({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  image: { type: String, required: true }
});

const CategoryModel: Model<Category> = mongoose.models.Category || mongoose.model<Category>('Category', CategorySchema);

export default CategoryModel;
