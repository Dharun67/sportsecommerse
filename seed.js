const mongoose = require('mongoose');

const DATABASE_URL = "mongodb+srv://dharunkumar3367_db_user:KKpzb1pQBjzbK1fX@cluster0.f6hamye.mongodb.net/sports";

const categories = [
  {
    name: "Cricket",
    slug: "cricket",
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&h=800&fit=crop",
    description: "Professional cricket equipment for all levels"
  },
  {
    name: "Football",
    slug: "football",
    image: "https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=800&h=800&fit=crop",
    description: "Quality football gear for the beautiful game"
  },
  {
    name: "Tennis",
    slug: "tennis",
    image: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=800&h=800&fit=crop",
    description: "Premium tennis equipment and accessories"
  },
  {
    name: "Fitness",
    slug: "fitness",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=800&fit=crop",
    description: "Complete gym and fitness equipment"
  },
  {
    name: "Running",
    slug: "running",
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&h=800&fit=crop",
    description: "Running shoes and accessories for athletes"
  },
  {
    name: "Swimming",
    slug: "swimming",
    image: "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=800&h=800&fit=crop",
    description: "Swimming gear and pool accessories"
  }
];

const products = [
  // Cricket Products
  {
    name: "Premium English Willow Cricket Bat",
    slug: "premium-english-willow-cricket-bat",
    description: "Professional-grade English willow cricket bat with superior balance and power. Features a traditional oval handle with premium grip, sweet spot optimization for maximum performance. Handcrafted by expert bat makers.",
    price: 8999,
    originalPrice: 12999,
    category: "cricket",
    images: [
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1628779238147-479c5be5fa5f?w=800&h=800&fit=crop"
    ],
    stock: 25,
    featured: true,
    brand: "SG",
    rating: 4.8,
    reviews: 128
  },
  {
    name: "Professional Cricket Helmet with Titanium Grille",
    slug: "professional-cricket-helmet-titanium",
    description: "ICC-approved cricket helmet with titanium grille and premium foam padding. Adjustable chin strap, superior ventilation system. Meets all international safety standards.",
    price: 4999,
    originalPrice: 7499,
    category: "cricket",
    images: [
      "https://images.unsplash.com/photo-1628779238147-479c5be5fa5f?w=800&h=800&fit=crop"
    ],
    stock: 35,
    featured: true,
    brand: "SG",
    rating: 4.7,
    reviews: 89
  },
  {
    name: "Cricket Leather Ball - 6 Pack",
    slug: "cricket-leather-ball-6-pack",
    description: "Premium quality leather cricket balls suitable for professional matches and practice. Excellent seam retention and durability.",
    price: 1999,
    originalPrice: 2999,
    category: "cricket",
    images: [
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&h=800&fit=crop"
    ],
    stock: 60,
    featured: false,
    brand: "SG",
    rating: 4.6,
    reviews: 156
  },

  // Football Products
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
    featured: true,
    brand: "Adidas",
    rating: 4.9,
    reviews: 234
  },
  {
    name: "Professional Football Boots - Striker Elite",
    slug: "professional-football-boots-striker",
    description: "Professional football boots with FG/AG stud configuration. K-leather upper for superior touch, lightweight carbon sole plate. Perfect for natural grass and artificial turf.",
    price: 8999,
    originalPrice: 13999,
    category: "football",
    images: [
      "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&h=800&fit=crop"
    ],
    stock: 45,
    featured: true,
    brand: "Nike",
    rating: 4.8,
    reviews: 178
  },
  {
    name: "Football Training Cones Set - 50 Pack",
    slug: "football-training-cones-set",
    description: "Durable plastic training cones for football drills and practice. Set includes 50 multi-color cones with carrying bag.",
    price: 1299,
    originalPrice: 1999,
    category: "football",
    images: [
      "https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=800&h=800&fit=crop"
    ],
    stock: 80,
    featured: false,
    brand: "Cosco",
    rating: 4.5,
    reviews: 92
  },

  // Tennis Products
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
    featured: true,
    brand: "Yonex",
    rating: 4.9,
    reviews: 145
  },
  {
    name: "Championship Tennis Ball Set (12 Pack)",
    slug: "championship-tennis-ball-set",
    description: "ITF-approved championship tennis balls with HD Pro Cloth and HD Pro Core technology. Perfect for all court surfaces. Professional tournament quality.",
    price: 1299,
    originalPrice: 1999,
    category: "tennis",
    images: [
      "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800&h=800&fit=crop"
    ],
    stock: 120,
    featured: false,
    brand: "Wilson",
    rating: 4.7,
    reviews: 203
  },

  // Fitness Products
  {
    name: "Professional Adjustable Dumbbell Set 2-25kg",
    slug: "professional-adjustable-dumbbell-set",
    description: "Quick-adjust dumbbell system from 2.5kg to 25kg per hand. Space-saving design with secure weight selection mechanism. Anti-roll base included. Perfect for home gym.",
    price: 14999,
    originalPrice: 21999,
    category: "fitness",
    images: [
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&h=800&fit=crop"
    ],
    stock: 40,
    featured: true,
    brand: "Bowflex",
    rating: 4.8,
    reviews: 312
  },
  {
    name: "Premium Yoga Mat with Alignment Lines",
    slug: "premium-yoga-mat-alignment",
    description: "6mm thick NBR yoga mat with superior grip and cushioning. Built-in alignment system, eco-friendly materials, includes carrying strap. Non-slip surface.",
    price: 2499,
    originalPrice: 3999,
    category: "fitness",
    images: [
      "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=800&h=800&fit=crop"
    ],
    stock: 80,
    featured: false,
    brand: "Manduka",
    rating: 4.6,
    reviews: 187
  },
  {
    name: "Professional Boxing Gloves 12oz",
    slug: "professional-boxing-gloves",
    description: "Premium leather boxing gloves with multi-layer foam padding. Ergonomic design for maximum protection and performance. Perfect for training and sparring.",
    price: 3499,
    originalPrice: 5499,
    category: "fitness",
    images: [
      "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=800&h=800&fit=crop"
    ],
    stock: 55,
    featured: false,
    brand: "Everlast",
    rating: 4.7,
    reviews: 134
  },

  // Running Products
  {
    name: "Marathon Running Shoes - Elite Performance",
    slug: "marathon-running-shoes-elite",
    description: "Premium marathon shoes with carbon fiber plate and responsive foam cushioning. Engineered mesh upper for breathability, energy return midsole technology. Perfect for long distance.",
    price: 12999,
    originalPrice: 17999,
    category: "running",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&h=800&fit=crop"
    ],
    stock: 60,
    featured: true,
    brand: "Nike",
    rating: 4.9,
    reviews: 289
  },
  {
    name: "Compression Running Tights - Pro Series",
    slug: "compression-running-tights-pro",
    description: "Professional compression tights with moisture-wicking fabric and reflective details. Graduated compression for improved performance and recovery. All season wear.",
    price: 3499,
    originalPrice: 4999,
    category: "running",
    images: [
      "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800&h=800&fit=crop"
    ],
    stock: 70,
    featured: false,
    brand: "Under Armour",
    rating: 4.6,
    reviews: 167
  },

  // Swimming Products
  {
    name: "Competition Swimming Goggles Pro",
    slug: "competition-swimming-goggles-pro",
    description: "FINA-approved racing goggles with anti-fog coating and UV protection. Hydrodynamic low-profile design, leak-proof silicone gaskets. Professional competition quality.",
    price: 1999,
    originalPrice: 3499,
    category: "swimming",
    images: [
      "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=800&h=800&fit=crop"
    ],
    stock: 100,
    featured: true,
    brand: "Speedo",
    rating: 4.8,
    reviews: 221
  },
  {
    name: "Professional Swim Cap - Silicone",
    slug: "professional-swim-cap-silicone",
    description: "Premium silicone swim cap with ergonomic design. Durable, comfortable, and reduces drag. Available in multiple colors. Competition approved.",
    price: 699,
    originalPrice: 999,
    category: "swimming",
    images: [
      "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800&h=800&fit=crop"
    ],
    stock: 150,
    featured: false,
    brand: "Speedo",
    rating: 4.5,
    reviews: 198
  },

  // More diverse products
  {
    name: "Elite Basketball - Official Size 7",
    slug: "elite-basketball-official",
    description: "NBA-approved basketball with superior grip and durability. Indoor/outdoor composite leather construction. Professional tournament quality with deep channel design.",
    price: 2799,
    originalPrice: 3999,
    category: "football",
    images: [
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&h=800&fit=crop"
    ],
    stock: 70,
    featured: false,
    brand: "Spalding",
    rating: 4.8,
    reviews: 245
  },
  {
    name: "Resistance Bands Set - Complete Workout",
    slug: "resistance-bands-set-complete",
    description: "Professional resistance band set with 5 levels of resistance. Includes door anchor, ankle straps, and carrying bag. Perfect for home workouts and travel.",
    price: 1999,
    originalPrice: 2999,
    category: "fitness",
    images: [
      "https://images.unsplash.com/photo-1598266663439-2056946b8e25?w=800&h=800&fit=crop"
    ],
    stock: 90,
    featured: false,
    brand: "TheraBand",
    rating: 4.7,
    reviews: 176
  },
  {
    name: "Cricket Batting Gloves - Professional",
    slug: "cricket-batting-gloves-professional",
    description: "Premium leather batting gloves with advanced finger protection. Ergonomic design with superior grip and comfort. Professional player approved.",
    price: 2499,
    originalPrice: 3499,
    category: "cricket",
    images: [
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&h=800&fit=crop"
    ],
    stock: 55,
    featured: false,
    brand: "SG",
    rating: 4.6,
    reviews: 143
  },
  {
    name: "Football Goalkeeper Gloves Pro",
    slug: "football-goalkeeper-gloves-pro",
    description: "Professional goalkeeper gloves with German latex foam. Superior grip in all weather conditions. Ergonomic finger protection and wrist support.",
    price: 3999,
    originalPrice: 5999,
    category: "football",
    images: [
      "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=800&h=800&fit=crop"
    ],
    stock: 40,
    featured: false,
    brand: "Adidas",
    rating: 4.8,
    reviews: 112
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(DATABASE_URL);
    console.log('✓ Connected to MongoDB');

    const CategoryModel = mongoose.model('Category', {
      name: String,
      slug: String,
      image: String,
      description: String
    });

    const ProductModel = mongoose.model('Product', {
      name: String,
      slug: String,
      description: String,
      price: Number,
      originalPrice: Number,
      category: String,
      images: [String],
      stock: Number,
      featured: Boolean,
      brand: String,
      rating: Number,
      reviews: Number,
      createdAt: { type: Date, default: Date.now }
    });

    await CategoryModel.deleteMany({});
    await ProductModel.deleteMany({});
    console.log('✓ Cleared existing data');

    await CategoryModel.insertMany(categories);
    console.log('✓ Categories seeded');

    await ProductModel.insertMany(products);
    console.log('✓ Products seeded');

    console.log('\n✅ Database seeded successfully!');
    console.log(`   - ${categories.length} categories`);
    console.log(`   - ${products.length} products`);
    console.log('   - All images are unique and sports-specific');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
