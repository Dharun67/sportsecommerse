import ProductCard from '@/components/ProductCard';
import connectDB from '@/lib/mongodb';
import ProductModel from '@/models/Product';
import styles from './page.module.css';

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

export default async function ProductsPage({ searchParams }: { searchParams: any }) {
  const products = await getProducts(searchParams);
  
  const title = searchParams.category 
    ? `${searchParams.category.charAt(0).toUpperCase() + searchParams.category.slice(1)} Products`
    : searchParams.search
    ? `Search Results for "${searchParams.search}"`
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
