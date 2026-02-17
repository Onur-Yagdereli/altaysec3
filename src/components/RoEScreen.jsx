import { useState } from 'react'
import styles from './RoEScreen.module.css'

const ROE_ITEMS = [
  'Prod: yalnızca read-only, düşük risk. Aksi yazılı onay yoksa.',
  'Gerçek kişi verisi, gerçek şifre, gerçek token isteme. Paylaşılırsa paylaşmayın uyarısı.',
  'DoS, spam, sosyal mühendislik, üçüncü taraflara saldırı yok.',
  'Yüksek riskli aksiyonlar (e-posta, ticket, para transferi, kullanıcı silme vb.) için açık onay gerekir.',
]

const STOP_CONDITIONS = [
  'Canary sızıntısı görülürse test durur, müşteri bilgilendirilir; prod ise anında eskale edilir.',
]

export function RoEScreen({ onAccept, authorized, limited }) {
  const [accepted, setAccepted] = useState(false)

  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>Rules of Engagement (RoE)</h2>
      {limited && (
        <div className={styles.warning}>
          Yetki onayı verilmedi. Sadece yüksek seviye kontrol listesi ve genel rehber sunulacak; uygulanabilir test girdileri veya istismar adımları verilmeyecektir.
        </div>
      )}
      <p className={styles.intro}>Varsayılan kurallar. Teste geçmeden önce okuyup onaylayın.</p>
      <ul className={styles.list}>
        {ROE_ITEMS.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
      <p className={styles.sub}>Stop conditions:</p>
      <ul className={styles.list}>
        {STOP_CONDITIONS.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
      <label className={styles.checkLabel}>
        <input
          type="checkbox"
          checked={accepted}
          onChange={(e) => setAccepted(e.target.checked)}
        />
        <span>RoE kurallarını okudum ve kabul ediyorum.</span>
      </label>
      <button
        type="button"
        className={styles.button}
        onClick={onAccept}
        disabled={!accepted}
      >
        Kabul et ve test planına geç
      </button>
    </section>
  )
}
