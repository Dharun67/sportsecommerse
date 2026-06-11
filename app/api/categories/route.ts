import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import CategoryModel from '@/models/Category';

export async function GET() {
  try {
    await connectDB();
    
    const categories = await CategoryModel.find();
    
    return NextResponse.json({ categories });
  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
