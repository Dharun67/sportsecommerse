import ProductCard from '@/components/ProductCard';
import connectDB from '@/lib/mongodb';
import ProductModel from '@/models/Product';
import styles from './page.module.css';

async function getCategoryProducts(slug: string) {
  await connectDB();
  const products = await ProductModel.find({ category: slug }).lean();
  return JSON.parse(JSON.stringify(products));
}

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  const products = await getCategoryProducts(params.slug);
  const categoryName = params.slug.charAt(0).toUpperCase() + params.slug.slice(1);

  return (
    <div className={styles.page}>
      <div className={styles.banner}>
        <div className={styles.container}>
          <h1>{categoryName}</h1>
          <p>Professional {categoryName.toLowerCase()} equipment for athletes</p>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.header}>
            <p>{products.length} products found</p>
          </div>

          {products.length > 0 ? (
            <div className={styles.productGrid}>
              {products.map((product: any) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <div className={styles.empty}>
              <h2>No products found</h2>
              <p>Check back soon for new arrivals</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
