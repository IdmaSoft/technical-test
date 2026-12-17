import { Catalog } from '../features/catalog/catalog';
import styles from './app.module.css';

export function App() {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div className={styles.bar}>
          <p className={styles.brand}>Andina Store</p>
          <p className={styles.note}>Secure payment</p>
        </div>
      </header>
      <main className={styles.content}>
        <h1>Our products</h1>
        <Catalog />
      </main>
    </div>
  );
}
