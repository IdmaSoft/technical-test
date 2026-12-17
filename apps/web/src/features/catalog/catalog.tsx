import { Button } from '../../shared/ui/button';
import styles from './catalog.module.css';
import { ProductCard } from './product-card';
import { useGetProductsQuery } from './products-api';

const PLACEHOLDERS = ['first', 'second', 'third'];
const VISIBLE_ON_OPEN = 2;

export function Catalog() {
  const { data: products, error, isFetching, refetch } = useGetProductsQuery();

  if (products) {
    return (
      <ul className={styles.grid}>
        {products.map((product, index) => (
          <li key={product.id}>
            <ProductCard product={product} priority={index < VISIBLE_ON_OPEN} />
          </li>
        ))}
      </ul>
    );
  }

  if (error && !isFetching) {
    return (
      <div className={styles.error} role="alert">
        <p>{error.message}</p>
        <Button onClick={() => void refetch()}>Try again</Button>
      </div>
    );
  }

  return (
    <div className={styles.grid} role="status" aria-label="Loading products">
      {PLACEHOLDERS.map((key) => (
        <div key={key} className={styles.placeholder} />
      ))}
    </div>
  );
}
