import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import CategoryModel from '@/models/Category';
import ProductModel from '@/models/Product';
const categories = [
  {
    name: "Cricket",
    slug: "cricket",
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&h=800&fit=crop"
  },
  {
    name: "Football",
    slug: "football",
    image: "https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=800&h=800&fit=crop"
  },
  {
    name: "Tennis",
    slug: "tennis",
    image: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=800&h=800&fit=crop"
  },
  {
    name: "Fitness",
    slug: "fitness",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=800&fit=crop"
  },
  {
    name: "Running",
    slug: "running",
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&h=800&fit=crop"
  },
  {
    name: "Swimming",
    slug: "swimming",
    image: "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=800&h=800&fit=crop"
  }
];

const products = [
  {
    name: "Premium English Willow Cricket Bat",
    slug: "premium-english-willow-cricket-bat",
    description: "Professional-grade English willow cricket bat with superior balance and power. Features a traditional oval handle with premium grip, sweet spot optimization for maximum performance.",
    price: 8999,
    originalPrice: 12999,
    category: "cricket",
    images: [
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1628779238147-479c5be5fa5f?w=800&h=800&fit=crop"
    ],
    stock: 25,
    featured: true
  },
  {
    name: "FIFA Pro Match Football - Size 5",
    slug: "fifa-pro-match-football",
    description: "Official match ball with thermal bonding technology. Superior air retention, perfect spherical shape, and enhanced grip for professional play in all weather conditions.",
    price: 2499,
    originalPrice: 3999,
    category: "football",
    images: [
      "https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=800&h=800&fit=crop"
    ],
    stock: 50,
    featured: true
  },
  {
    name: "Carbon Fiber Tennis Racket Pro",
    slug: "carbon-fiber-tennis-racket-pro",
    description: "Ultra-lightweight carbon fiber construction with expanded sweet spot. Perfect weight distribution for power and control. Includes premium carrying case.",
    price: 7499,
    originalPrice: 11999,
    category: "tennis",
    images: [
      "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1617882752178-f86cee5188d3?w=800&h=800&fit=crop"
    ],
    stock: 30,
    featured: true
  },
  {
    name: "Professional Adjustable Dumbbell Set",
    slug: "professional-adjustable-dumbbell-set",
    description: "Quick-adjust dumbbell system from 2.5kg to 25kg per hand. Space-saving design with secure weight selection mechanism. Anti-roll base included.",
    price: 14999,
    originalPrice: 21999,
    category: "fitness",
    images: [
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=800&fit=crop"
    ],
    stock: 40,
    featured: true
  },
  {
    name: "Marathon Running Shoes - Elite Performance",
    slug: "marathon-running-shoes-elite",
    description: "Premium marathon shoes with carbon fiber plate and responsive foam cushioning. Engineered mesh upper for breathability, energy return midsole technology.",
    price: 12999,
    originalPrice: 17999,
    category: "running",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&h=800&fit=crop"
    ],
    stock: 60,
    featured: true
  },
  {
    name: "Competition Swimming Goggles Pro",
    slug: "competition-swimming-goggles-pro",
    description: "FINA-approved racing goggles with anti-fog coating and UV protection. Hydrodynamic low-profile design, leak-proof silicone gaskets.",
    price: 1999,
    originalPrice: 3499,
    category: "swimming",
    images: [
      "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=800&h=800&fit=crop"
    ],
    stock: 100,
    featured: true
  },
  {
    name: "Professional Cricket Helmet",
    slug: "professional-cricket-helmet",
    description: "ICC-approved cricket helmet with titanium grille and premium foam padding. Adjustable chin strap, superior ventilation system.",
    price: 4999,
    originalPrice: 7499,
    category: "cricket",
    images: [
      "https://images.unsplash.com/photo-1628779238147-479c5be5fa5f?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&h=800&fit=crop"
    ],
    stock: 35,
    featured: true
  },
  {
    name: "Premium Football Boots - Striker Elite",
    slug: "premium-football-boots-striker",
    description: "Professional football boots with FG/AG stud configuration. K-leather upper for superior touch, lightweight carbon sole plate.",
    price: 8999,
    originalPrice: 13999,
    category: "football",
    images: [
      "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1508098682722-e99c643e7f0b?w=800&h=800&fit=crop"
    ],
    stock: 45,
    featured: true
  },
  {
    name: "Premium Yoga Mat with Alignment Lines",
    slug: "premium-yoga-mat-alignment",
    description: "6mm thick NBR yoga mat with superior grip and cushioning. Built-in alignment system, eco-friendly materials, includes carrying strap.",
    price: 2499,
    originalPrice: 3999,
    category: "fitness",
    images: [
      "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=800&h=800&fit=crop"
    ],
    stock: 80,
    featured: false
  },
  {
    name: "Championship Tennis Ball Set (6 Pack)",
    slug: "championship-tennis-ball-set",
    description: "ITF-approved championship tennis balls with HD Pro Cloth and HD Pro Core technology. Perfect for all court surfaces.",
    price: 1299,
    originalPrice: 1999,
    category: "tennis",
    images: [
      "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800&h=800&fit=crop"
    ],
    stock: 120,
    featured: false
  },
  {
    name: "Professional Boxing Gloves",
    slug: "professional-boxing-gloves",
    description: "Premium leather boxing gloves with multi-layer foam padding. Ergonomic design for maximum protection and performance.",
    price: 3499,
    originalPrice: 5499,
    category: "fitness",
    images: [
      "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1517438476312-10d79c077509?w=800&h=800&fit=crop"
    ],
    stock: 55,
    featured: false
  },
  {
    name: "Elite Basketball - Official Size",
    slug: "elite-basketball-official",
    description: "NBA-approved basketball with superior grip and durability. Indoor/outdoor composite leather construction.",
    price: 2799,
    originalPrice: 3999,
    category: "football",
    images: [
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1504450758481-7338eba7524a?w=800&h=800&fit=crop"
    ],
    stock: 70,
    featured: false
  },
  {
    name: "Swimming Training Fins",
    slug: "swimming-training-fins",
    description: "Hydrodynamic short blade fins for speed and technique training. Comfortable foot pockets with durable rubber construction.",
    price: 2199,
    originalPrice: 3299,
    category: "swimming",
    images: [
      "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=800&h=800&fit=crop"
    ],
    stock: 90,
    featured: false
  },
  {
    name: "Trail Running Backpack 20L",
    slug: "trail-running-backpack-20l",
    description: "Lightweight hydration backpack with 20L capacity. Breathable back panel, integrated rain cover, and multiple organisational pockets.",
    price: 4499,
    originalPrice: 6999,
    category: "running",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&h=800&fit=crop"
    ],
    stock: 35,
    featured: false
  },
  {
    name: "Resistance Band Set - 5 Levels",
    slug: "resistance-band-set-5-levels",
    description: "Complete set of 5 resistance bands from light to extra heavy. Natural latex construction, ideal for strength training and rehabilitation.",
    price: 1299,
    originalPrice: 1999,
    category: "fitness",
    images: [
      "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&h=800&fit=crop"
    ],
    stock: 150,
    featured: false
  },
  {
    name: "Cricket Batting Gloves - Pro Series",
    slug: "cricket-batting-gloves-pro",
    description: "Premium batting gloves with reinforced palm, superior grip, and excellent ventilation. Suitable for all playing conditions.",
    price: 1799,
    originalPrice: 2799,
    category: "cricket",
    images: [
      "https://images.unsplash.com/photo-1593786000847-7769a3dd50be?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&h=800&fit=crop"
    ],
    stock: 60,
    featured: false
  }
];

export async function GET(req: NextRequest) {
  // Protect seed in production
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json({ error: 'Seed disabled in production' }, { status: 403 });
  }
  try {
    await connectDB();

    await CategoryModel.deleteMany({});
    await ProductModel.deleteMany({});

    await CategoryModel.insertMany(categories);
    await ProductModel.insertMany(products);

    return NextResponse.json({
      success: true,
      message: 'Database seeded successfully!',
      data: {
        categories: categories.length,
        products: products.length
      }
    });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      error: error.message
    }, { status: 500 });
  }
}
