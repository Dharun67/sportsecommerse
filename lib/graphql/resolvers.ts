import connectDB from '@/lib/mongodb';
import ProductModel from '@/models/Product';
import CategoryModel from '@/models/Category';
import UserModel from '@/models/User';
import CartModel from '@/models/Cart';
import OrderModel from '@/models/Order';
import ReviewModel from '@/models/Review';
import WishlistModel from '@/models/Wishlist';
import bcrypt from 'bcryptjs';
import { signToken } from '@/lib/auth';

export interface GQLContext {
  userId?: string;
  userEmail?: string;
  setCookie?: (name: string, value: string, options: Record<string, any>) => void;
  clearCookie?: (name: string) => void;
}

function requireAuth(ctx: GQLContext) {
  if (!ctx.userId) throw new Error('UNAUTHENTICATED');
}

// Helper: enrich product with computed fields
function enrichProduct(p: any) {
  if (!p) return null;
  const obj = p.toObject ? p.toObject() : { ...p };
  obj._id = obj._id?.toString();
  obj.discount = obj.originalPrice
    ? Math.round(((obj.originalPrice - obj.price) / obj.originalPrice) * 100)
    : null;
  obj.createdAt = obj.createdAt?.toString() || new Date().toString();
  return obj;
}

// Helper: build cart with totals
async function buildCart(userId: string) {
  let cart = await CartModel.findOne({ userId });
  if (!cart) cart = await CartModel.create({ userId, items: [] });

  const itemsWithProducts = await Promise.all(
    cart.items.map(async (item: any) => {
      const product = await ProductModel.findById(item.productId).lean();
      return { productId: item.productId, quantity: item.quantity, product: product ? enrichProduct(product) : null };
    })
  );

  const total = itemsWithProducts.reduce((sum, item) => {
    return sum + (item.product?.price || 0) * item.quantity;
  }, 0);

  return {
    _id: cart._id.toString(),
    userId: cart.userId,
    items: itemsWithProducts,
    total,
    itemCount: itemsWithProducts.reduce((sum, i) => sum + i.quantity, 0),
  };
}

export const resolvers = {
  Query: {
    products: async (_: any, { filter = {}, sort = {}, limit = 20, offset = 0 }: any) => {
      await connectDB();
      const query: any = {};

      if (filter.category) query.category = filter.category;
      if (filter.brand) query.brand = { $regex: filter.brand, $options: 'i' };
      if (filter.search) query.name = { $regex: filter.search, $options: 'i' };
      if (filter.featured) query.featured = true;
      if (filter.onSale) query.originalPrice = { $exists: true, $ne: null };
      if (filter.minPrice != null || filter.maxPrice != null) {
        query.price = {};
        if (filter.minPrice != null) query.price.$gte = filter.minPrice;
        if (filter.maxPrice != null) query.price.$lte = filter.maxPrice;
      }

      let dbSort: any = { createdAt: -1 };
      if (sort.field) {
        dbSort = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }

      const [products, total] = await Promise.all([
        ProductModel.find(query).sort(dbSort).skip(offset).limit(limit).lean(),
        ProductModel.countDocuments(query),
      ]);

      return {
        products: products.map(enrichProduct),
        total,
        hasMore: offset + limit < total,
      };
    },

    product: async (_: any, { slug }: { slug: string }) => {
      await connectDB();
      const p = await ProductModel.findOne({ slug }).lean();
      return p ? enrichProduct(p) : null;
    },

    featuredProducts: async (_: any, { limit = 8 }: { limit?: number }) => {
      await connectDB();
      const products = await ProductModel.find({ featured: true }).limit(limit).lean();
      return products.map(enrichProduct);
    },

    categories: async () => {
      await connectDB();
      const categories = await CategoryModel.find().lean();
      return categories.map((c: any) => ({ ...c, _id: c._id.toString() }));
    },

    category: async (_: any, { slug }: { slug: string }) => {
      await connectDB();
      const c = await CategoryModel.findOne({ slug }).lean();
      return c ? { ...(c as any), _id: (c as any)._id.toString() } : null;
    },

    me: async (_: any, __: any, ctx: GQLContext) => {
      if (!ctx.userId) return null;
      await connectDB();
      const user = await UserModel.findById(ctx.userId).select('-password').lean();
      if (!user) return null;
      const u = user as any;
      return { ...u, _id: u._id.toString(), createdAt: u.createdAt?.toString() || '' };
    },

    cart: async (_: any, __: any, ctx: GQLContext) => {
      requireAuth(ctx);
      await connectDB();
      return buildCart(ctx.userId!);
    },

    orders: async (_: any, __: any, ctx: GQLContext) => {
      requireAuth(ctx);
      await connectDB();
      const orders = await OrderModel.find({ userId: ctx.userId }).sort({ createdAt: -1 }).lean();
      return orders.map((o: any) => ({
        ...o,
        _id: o._id.toString(),
        createdAt: o.createdAt?.toString() || '',
        items: o.items.map((i: any) => ({ productId: i.productId, quantity: i.quantity })),
      }));
    },

    order: async (_: any, { id }: { id: string }, ctx: GQLContext) => {
      requireAuth(ctx);
      await connectDB();
      const o = await OrderModel.findOne({ _id: id, userId: ctx.userId }).lean();
      if (!o) return null;
      const order = o as any;
      return {
        ...order,
        _id: order._id.toString(),
        createdAt: order.createdAt?.toString() || '',
        items: order.items.map((i: any) => ({ productId: i.productId, quantity: i.quantity })),
      };
    },

    reviews: async (_: any, { productId }: { productId: string }) => {
      await connectDB();
      const reviews = await ReviewModel.find({ productId }).sort({ createdAt: -1 }).lean();
      return reviews.map((r: any) => ({
        ...r,
        _id: r._id.toString(),
        createdAt: r.createdAt?.toString() || '',
      }));
    },
  },

  // Field resolvers
  Product: {
    categoryData: async (parent: any) => {
      await connectDB();
      const c = await CategoryModel.findOne({ slug: parent.category }).lean();
      return c ? { ...(c as any), _id: (c as any)._id.toString() } : null;
    },
  },

  Category: {
    productCount: async (parent: any) => {
      await connectDB();
      return ProductModel.countDocuments({ category: parent.slug });
    },
  },

  OrderItem: {
    product: async (parent: any) => {
      await connectDB();
      const p = await ProductModel.findById(parent.productId).lean();
      return p ? enrichProduct(p) : null;
    },
  },

  Mutation: {
    signup: async (_: any, { name, email, password }: any, ctx: GQLContext) => {
      await connectDB();
      try {
        const existing = await UserModel.findOne({ email });
        if (existing) return { success: false, error: 'Email already registered' };

        const hashed = await bcrypt.hash(password, 10);
        const user = await UserModel.create({ name, email, password: hashed });
        const token = signToken({ userId: user._id.toString(), email: user.email });

        ctx.setCookie?.('token', token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          maxAge: 60 * 60 * 24 * 7,
          path: '/',
        });

        return {
          success: true,
          user: { _id: user._id.toString(), name: user.name, email: user.email, createdAt: user.createdAt?.toString() || '' },
        };
      } catch (e: any) {
        return { success: false, error: e.message };
      }
    },

    login: async (_: any, { email, password }: any, ctx: GQLContext) => {
      await connectDB();
      try {
        const user = await UserModel.findOne({ email });
        if (!user) return { success: false, error: 'Invalid credentials' };

        const valid = await bcrypt.compare(password, user.password);
        if (!valid) return { success: false, error: 'Invalid credentials' };

        const token = signToken({ userId: user._id.toString(), email: user.email });

        ctx.setCookie?.('token', token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          maxAge: 60 * 60 * 24 * 7,
          path: '/',
        });

        return {
          success: true,
          user: { _id: user._id.toString(), name: user.name, email: user.email, createdAt: user.createdAt?.toString() || '' },
        };
      } catch (e: any) {
        return { success: false, error: e.message };
      }
    },

    logout: async (_: any, __: any, ctx: GQLContext) => {
      ctx.clearCookie?.('token');
      return true;
    },

    addToCart: async (_: any, { productId, quantity }: any, ctx: GQLContext) => {
      requireAuth(ctx);
      await connectDB();

      let cart = await CartModel.findOne({ userId: ctx.userId });
      if (!cart) cart = await CartModel.create({ userId: ctx.userId, items: [] });

      const existing = cart.items.find((i: any) => i.productId === productId);
      if (existing) {
        existing.quantity += quantity;
      } else {
        (cart.items as any[]).push({ productId, quantity });
      }
      await cart.save();
      return buildCart(ctx.userId!);
    },

    updateCartItem: async (_: any, { productId, quantity }: any, ctx: GQLContext) => {
      requireAuth(ctx);
      await connectDB();
      const cart = await CartModel.findOne({ userId: ctx.userId });
      if (cart) {
        const item = cart.items.find((i: any) => i.productId === productId);
        if (item) {
          if (quantity <= 0) {
            cart.items = cart.items.filter((i: any) => i.productId !== productId);
          } else {
            item.quantity = quantity;
          }
          await cart.save();
        }
      }
      return buildCart(ctx.userId!);
    },

    removeFromCart: async (_: any, { productId }: any, ctx: GQLContext) => {
      requireAuth(ctx);
      await connectDB();
      const cart = await CartModel.findOne({ userId: ctx.userId });
      if (cart) {
        cart.items = cart.items.filter((i: any) => i.productId !== productId);
        await cart.save();
      }
      return buildCart(ctx.userId!);
    },

    clearCart: async (_: any, __: any, ctx: GQLContext) => {
      requireAuth(ctx);
      await connectDB();
      await CartModel.findOneAndUpdate({ userId: ctx.userId }, { items: [] });
      return true;
    },

    createOrder: async (_: any, { shippingAddress }: any, ctx: GQLContext) => {
      requireAuth(ctx);
      await connectDB();

      const cart = await CartModel.findOne({ userId: ctx.userId });
      if (!cart || cart.items.length === 0) throw new Error('Cart is empty');

      // Batch-fetch all products
      const productIds = cart.items.map((i: any) => i.productId);
      const products = await ProductModel.find({ _id: { $in: productIds } }).lean();
      const productMap = new Map(products.map((p: any) => [p._id.toString(), p]));

      let total = 0;
      for (const item of cart.items) {
        const p = productMap.get(item.productId) as any;
        if (p) total += p.price * item.quantity;
      }

      const order = await OrderModel.create({
        userId: ctx.userId,
        items: cart.items.map((i: any) => ({ productId: i.productId, quantity: i.quantity })),
        total,
        shippingAddress,
        status: 'pending',
      });

      cart.items = [];
      await cart.save();

      return {
        _id: order._id.toString(),
        userId: order.userId,
        items: order.items.map((i: any) => ({ productId: i.productId, quantity: i.quantity })),
        total: order.total,
        status: order.status,
        shippingAddress: order.shippingAddress,
        createdAt: order.createdAt?.toString() || '',
      };
    },

    addToWishlist: async (_: any, { productId }: any, ctx: GQLContext) => {
      requireAuth(ctx);
      await connectDB();
      let wl = await WishlistModel.findOne({ userId: ctx.userId });
      if (!wl) wl = await WishlistModel.create({ userId: ctx.userId, productIds: [] });
      if (!wl.productIds.includes(productId)) {
        wl.productIds.push(productId);
        await wl.save();
      }
      return wl.productIds;
    },

    removeFromWishlist: async (_: any, { productId }: any, ctx: GQLContext) => {
      requireAuth(ctx);
      await connectDB();
      const wl = await WishlistModel.findOne({ userId: ctx.userId });
      if (wl) {
        wl.productIds = wl.productIds.filter((id: string) => id !== productId);
        await wl.save();
        return wl.productIds;
      }
      return [];
    },

    addReview: async (_: any, { productId, rating, comment }: any, ctx: GQLContext) => {
      requireAuth(ctx);
      await connectDB();
      const user = await UserModel.findById(ctx.userId).lean() as any;
      if (!user) throw new Error('User not found');

      const review = await ReviewModel.create({
        productId,
        userId: ctx.userId,
        userName: user.name,
        rating,
        comment,
      });

      // Update product's aggregate rating
      const reviews = await ReviewModel.find({ productId }).lean();
      const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
      await ProductModel.findByIdAndUpdate(productId, { rating: Math.round(avgRating * 10) / 10, reviews: reviews.length });

      return {
        _id: review._id.toString(),
        productId: review.productId,
        userId: review.userId,
        userName: review.userName,
        rating: review.rating,
        comment: review.comment,
        createdAt: review.createdAt?.toString() || '',
      };
    },
  },
};
