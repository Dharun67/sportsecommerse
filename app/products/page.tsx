import ProductCard from '@/components/ProductCard';
import connectDB from '@/lib/mongodb';
import ProductModel from '@/models/Product';
import styles from './page.module.css';

export const dynamic = 'force-dynamic';

async function getProducts(searchParams: any) {
  await connectDB();
  
  let query: any = {};
  
  if (searchParams.category) {
    query.category = searchParams.category;
  }
  
  if (searchParams.search) {
    query.name = { $regex: searchParams.search, $options: 'i' };
  }
  
  const products = await ProductModel.find(query).sort({ createdAt: -1 }).lean();
  return JSON.parse(JSON.stringify(products));
}

export default async function ProductsPage({ searchParams }: { searchParams: Promise<any> }) {
  const resolvedParams = await searchParams;
  const products = await getProducts(resolvedParams);
  
  const title = resolvedParams.category 
    ? `${resolvedParams.category.charAt(0).toUpperCase() + resolvedParams.category.slice(1)} Products`
    : resolvedParams.search
    ? `Search Results for "${resolvedParams.search}"`
    : 'All Products';

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>{title}</h1>
          <p>{products.length} products found</p>
        </div>
        
        {products.length > 0 ? (
          <div className={styles.grid}>
            {products.map((product: any) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <h2>No products found</h2>
            <p>Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
