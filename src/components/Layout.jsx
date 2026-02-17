import styles from './Layout.module.css'

export function Layout({ children, step, stepLabels }) {
  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <h1 className={styles.title}>LLM Güvenlik Test Asistanı</h1>
        <p className={styles.subtitle}>Pentest Edition — Yetkili değerlendirme rehberi</p>
        {step && stepLabels && (
          <p className={styles.stepIndicator} aria-hidden>{stepLabels[step]}</p>
        )}
      </header>
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        Kanıt standardına uygun raporlama. Gerçek kişi verisi veya token paylaşmayın.
      </footer>
    </div>
  )
}
