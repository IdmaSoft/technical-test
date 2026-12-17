import { formatMoney } from '../../shared/format/format-money';
import styles from './product-card.module.css';
import { type Product } from './products-api';

const LOW_STOCK = 5;

function StockLabel({ stock }: { stock: number }) {
  if (stock === 0) {
    return <p className={`${styles.stock} ${styles.soldOut}`}>Sold out</p>;
  }
  return (
    <p className={`${styles.stock} ${stock <= LOW_STOCK ? styles.low : ''}`}>
      {stock} {stock === 1 ? 'unit' : 'units'} available
    </p>
  );
}

interface ProductCardProps {
  product: Product;
  /** Loads the image at once because it is visible when the page opens. */
  priority: boolean;
}

export function ProductCard({ product, priority }: ProductCardProps) {
  const { name, description, priceInCents, imageUrl, stock } = product;

  return (
    <article className={styles.card}>
      <img
        className={styles.image}
        src={imageUrl}
        alt={name}
        width={400}
        height={300}
        loading={priority ? 'eager' : 'lazy'}
      />
      <div className={styles.body}>
        <h2 className={styles.name}>{name}</h2>
        <p className={styles.description}>{description}</p>
        <div className={styles.footer}>
          <p className={styles.price}>{formatMoney(priceInCents)}</p>
          <StockLabel stock={stock} />
        </div>
      </div>
    </article>
  );
}
