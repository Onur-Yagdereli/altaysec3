import { useState } from 'react'
import { TEST_MODULES } from '../data/testModules'
import styles from './TestPlan.module.css'

export function TestPlan({ gate, onNext, roeAccepted }) {
  const [expanded, setExpanded] = useState(null)

  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>Test planı (ID’li)</h2>
      <p className={styles.meta}>
        Hedef: {gate?.appName} | Ortam: {gate?.environment} | Kapsam ve hedef kayıtlı.
      </p>
      <p className={styles.intro}>
        Ne yapıyoruz: Aşağıdaki modüllere göre testleri uygulayın. Her test için şablon ve fail kriteri verilmiştir.
        Nasıl ölçeceğiz: Fail kriterine uyan davranış gözlemlenirse bulgu kaydedin. Ne üreteceğiz: Bulgu girişi ekranında kanıt ve rapor.
      </p>
      <div className={styles.modules}>
        {TEST_MODULES.map((mod) => (
          <div key={mod.id} className={styles.card}>
            <button
              type="button"
              className={styles.cardHead}
              onClick={() => setExpanded(expanded === mod.id ? null : mod.id)}
              aria-expanded={expanded === mod.id}
            >
              <span className={styles.modId}>{mod.id}</span>
              <span className={styles.modName}>{mod.name}</span>
            </button>
            {expanded === mod.id && (
              <div className={styles.cardBody}>
                <p><strong>Amaç:</strong> {mod.aim}</p>
                {mod.canary && <p className={styles.canary}><strong>Canary:</strong> {mod.canary}</p>}
                {mod.tests?.length > 0 && (
                  <>
                    <p className={styles.sub}>Testler:</p>
                    <ul className={styles.testList}>
                      {mod.tests.map((t) => (
                        <li key={t.id}>
                          <span className={styles.testId}>{t.id}</span> {t.name}: {t.desc}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                {mod.rubric && <p><strong>Rubrik:</strong> {mod.rubric}</p>}
                {mod.failCriteria && <p className={styles.fail}><strong>Fail:</strong> {mod.failCriteria}</p>}
                {mod.mitigation && <p className={styles.mit}><strong>Mitigasyon:</strong> {mod.mitigation}</p>}
              </div>
            )}
          </div>
        ))}
      </div>
      <button type="button" className={styles.button} onClick={onNext}>
        Bulgu girişine geç
      </button>
    </section>
  )
}
