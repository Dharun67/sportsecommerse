import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import ProductModel from '@/models/Product';
export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const featured = searchParams.get('featured');
    const brand = searchParams.get('brand');
    const filter = searchParams.get('filter'); // 'sale', 'new', 'men', 'women'
    const sort = searchParams.get('sort');     // 'newest', 'popular', 'trending'
    const query: any = {};
    if (category) query.category = category;
    if (featured === 'true') query.featured = true;
    if (search) query.name = { $regex: search, $options: 'i' };
    if (brand) query.brand = { $regex: brand, $options: 'i' };

    // filter=sale → has a discount
    if (filter === 'sale') {
      query.originalPrice = { $exists: true, $ne: null };
    }

    let dbQuery = ProductModel.find(query);

    // Sort
    if (sort === 'popular' || sort === 'trending') {
      dbQuery = dbQuery.sort({ featured: -1, createdAt: -1 });
    } else {
      dbQuery = dbQuery.sort({ createdAt: -1 });
    }

    const products = await dbQuery.lean();

    return NextResponse.json({ products });
  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
