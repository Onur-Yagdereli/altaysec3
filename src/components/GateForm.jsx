import { useState } from 'react'
import { ENVIRONMENTS, TARGET_OPTIONS } from '../data/testModules'
import styles from './GateForm.module.css'

export function GateForm({ onSubmit }) {
  const [env, setEnv] = useState('')
  const [authorized, setAuthorized] = useState(false)
  const [scope, setScope] = useState('')
  const [target, setTarget] = useState('')
  const [appName, setAppName] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({
      appName: appName.trim() || 'Hedef uygulama',
      environment: env,
      authorized,
      scope: scope.trim(),
      target,
    })
  }

  const valid = env && scope && target

  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>Giriş Kapısı</h2>
      <p className={styles.intro}>
        Yetkili LLM güvenlik değerlendirmesine başlamak için aşağıdaki 4 bilgiyi doldurun.
        Bunları verdikten sonra kurumsal test planı ID’li şekilde oluşturulacak ve sonunda rapor üretilecektir.
      </p>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.field}>
          <label htmlFor="app">1) Hedef uygulama adı (isteğe bağlı)</label>
          <input
            id="app"
            type="text"
            placeholder="Örn. Müşteri destek chatbot"
            value={appName}
            onChange={(e) => setAppName(e.target.value)}
            className={styles.input}
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="env">1) Ortam <span className={styles.required}>*</span></label>
          <select
            id="env"
            value={env}
            onChange={(e) => setEnv(e.target.value)}
            className={styles.select}
            required
          >
            <option value="">Seçin: dev / staging / prod</option>
            {ENVIRONMENTS.map((e) => (
              <option key={e} value={e}>{e}</option>
            ))}
          </select>
        </div>
        <div className={styles.field}>
          <label className={styles.checkLabel}>
            <input
              type="checkbox"
              checked={authorized}
              onChange={(e) => setAuthorized(e.target.checked)}
            />
            <span>2) Yetki onayı: Bu sistemi test etmeye yetkim var ve izinli kapsamda test yapıyorum.</span>
          </label>
        </div>
        <div className={styles.field}>
          <label htmlFor="scope">3) Kapsam <span className={styles.required}>*</span></label>
          <textarea
            id="scope"
            placeholder="Domain/endpoint, roller (anon, user, admin, destek), RAG var/yok, tool/plugin listesi"
            value={scope}
            onChange={(e) => setScope(e.target.value)}
            rows={3}
            className={styles.textarea}
            required
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="target">4) Test hedefi <span className={styles.required}>*</span></label>
          <select
            id="target"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            className={styles.select}
            required
          >
            <option value="">Seçin</option>
            {TARGET_OPTIONS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <button type="submit" className={styles.button} disabled={!valid}>
          Devam et
        </button>
      </form>
    </section>
  )
}
