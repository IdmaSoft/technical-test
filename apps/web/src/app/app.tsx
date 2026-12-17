import { selectStep } from '../features/checkout/checkout-slice';
import styles from './app.module.css';
import { useAppSelector } from './hooks';

export function App() {
  const step = useAppSelector(selectStep);

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div className={styles.bar}>
          <p className={styles.brand}>Andina Store</p>
          <p className={styles.note}>Secure payment</p>
        </div>
      </header>
      <main className={styles.content} data-step={step}>
        <h1>Our products</h1>
        <p className={styles.empty}>The catalog will be available soon.</p>
      </main>
    </div>
  );
}
