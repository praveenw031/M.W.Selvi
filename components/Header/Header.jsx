import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <span className={styles.brand}>Selvi</span>
        <nav className={styles.nav}>Home | About | Products</nav>
      </div>
    </header>
  );
}
