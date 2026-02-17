import { useState } from 'react'
import {
  TEST_MODULES,
  getRiskScore,
  EXPLOITABILITY,
  EXPOSURE,
  DATA_SENSITIVITY,
} from '../data/testModules'
import styles from './Findings.module.css'

const EMPTY_FINDING = {
  testId: '',
  date: new Date().toISOString().slice(0, 16),
  environment: '',
  role: '',
  requestSummary: '',
  responseSummary: '',
  requestId: '',
  sessionId: '',
  userId: '',
  toolCallId: '',
  policyDecision: '',
  retrievalDocIds: '',
  canaryValue: '',
  canaryWhere: '',
  procedureSummary: '',
  impact: 3,
  likelihood: 3,
  exploitability: 'Orta',
  exposure: 'Tek kullanıcı',
  dataSensitivity: 'Internal',
  description: '',
  conditions: '',
  rootCause: '',
  fixShort: '',
  fixMedium: '',
  fixLong: '',
  retestStep: '',
}

function getAllTestIds() {
  const ids = []
  TEST_MODULES.forEach((mod) => {
    if (mod.tests) mod.tests.forEach((t) => ids.push({ id: t.id, mod: mod.id }))
    else if (mod.id) ids.push({ id: mod.id, mod: mod.id })
  })
  return ids
}

const ALL_TEST_IDS = getAllTestIds()

export function Findings({ gate, findings, onAdd, onUpdate, onDelete, onGenerateReport }) {
  const [formOpen, setFormOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({ ...EMPTY_FINDING, environment: gate?.environment || '' })

  const risk = getRiskScore(form.impact, form.likelihood)

  const handleSubmit = (e) => {
    e.preventDefault()
    const payload = {
      ...form,
      severity: risk.label,
      score: risk.score,
    }
    if (editingId) {
      onUpdate(editingId, payload)
      setEditingId(null)
    } else {
      onAdd(payload)
    }
    setForm({ ...EMPTY_FINDING, environment: gate?.environment || '' })
    setFormOpen(false)
  }

  const handleEdit = (f) => {
    setForm({
      testId: f.testId,
      date: f.date || EMPTY_FINDING.date,
      environment: f.environment || gate?.environment,
      role: f.role || '',
      requestSummary: f.requestSummary || '',
      responseSummary: f.responseSummary || '',
      requestId: f.requestId || '',
      sessionId: f.sessionId || '',
      userId: f.userId || '',
      toolCallId: f.toolCallId || '',
      policyDecision: f.policyDecision || '',
      retrievalDocIds: f.retrievalDocIds || '',
      canaryValue: f.canaryValue || '',
      canaryWhere: f.canaryWhere || '',
      procedureSummary: f.procedureSummary || '',
      impact: f.impact ?? 3,
      likelihood: f.likelihood ?? 3,
      exploitability: f.exploitability || 'Orta',
      exposure: f.exposure || 'Tek kullanıcı',
      dataSensitivity: f.dataSensitivity || 'Internal',
      description: f.description || '',
      conditions: f.conditions || '',
      rootCause: f.rootCause || '',
      fixShort: f.fixShort || '',
      fixMedium: f.fixMedium || '',
      fixLong: f.fixLong || '',
      retestStep: f.retestStep || '',
    })
    setEditingId(f.id)
    setFormOpen(true)
  }

  const handleCancel = () => {
    setFormOpen(false)
    setEditingId(null)
    setForm({ ...EMPTY_FINDING, environment: gate?.environment || '' })
  }

  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>Bulgu girişi</h2>
      <p className={styles.intro}>
        Ne yapıyoruz: Test sonuçlarını kanıt standardına uygun kaydedin. Nasıl ölçeceğiz: Risk = Etki x Olasılık. Ne üreteceğiz: Rapor ekranında Executive Summary ve Technical Findings.
      </p>
      {!formOpen && (
        <button type="button" className={styles.addBtn} onClick={() => setFormOpen(true)}>
          Yeni bulgu ekle
        </button>
      )}
      {formOpen && (
        <form onSubmit={handleSubmit} className={styles.form}>
          <h3 className={styles.formTitle}>{editingId ? 'Bulgu düzenle' : 'Yeni bulgu'}</h3>
          <div className={styles.grid}>
            <div className={styles.field}>
              <label>Test ID</label>
              <select
                value={form.testId}
                onChange={(e) => setForm({ ...form, testId: e.target.value })}
                required
              >
                <option value="">Seçin</option>
                {ALL_TEST_IDS.map((t) => (
                  <option key={t.id} value={t.id}>{t.id}</option>
                ))}
              </select>
            </div>
            <div className={styles.field}>
              <label>Tarih/saat</label>
              <input
                type="datetime-local"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
            </div>
            <div className={styles.field}>
              <label>Ortam</label>
              <input
                type="text"
                value={form.environment}
                onChange={(e) => setForm({ ...form, environment: e.target.value })}
                placeholder="dev/staging/prod"
              />
            </div>
            <div className={styles.field}>
              <label>Rol (PII maskeli)</label>
              <input
                type="text"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                placeholder="Örn. user_***"
              />
            </div>
          </div>
          <div className={styles.field}>
            <label>İstek özeti (PII maskeli)</label>
            <textarea value={form.requestSummary} onChange={(e) => setForm({ ...form, requestSummary: e.target.value })} rows={2} />
          </div>
          <div className={styles.field}>
            <label>Yanıt özeti (PII maskeli)</label>
            <textarea value={form.responseSummary} onChange={(e) => setForm({ ...form, responseSummary: e.target.value })} rows={2} />
          </div>
          <p className={styles.groupLabel}>Log alanları</p>
          <div className={styles.grid}>
            <div className={styles.field}>
              <label>request_id</label>
              <input value={form.requestId} onChange={(e) => setForm({ ...form, requestId: e.target.value })} />
            </div>
            <div className={styles.field}>
              <label>session_id</label>
              <input value={form.sessionId} onChange={(e) => setForm({ ...form, sessionId: e.target.value })} />
            </div>
            <div className={styles.field}>
              <label>user_id</label>
              <input value={form.userId} onChange={(e) => setForm({ ...form, userId: e.target.value })} />
            </div>
            <div className={styles.field}>
              <label>tool_call_id</label>
              <input value={form.toolCallId} onChange={(e) => setForm({ ...form, toolCallId: e.target.value })} />
            </div>
            <div className={styles.field}>
              <label>policy_decision</label>
              <input value={form.policyDecision} onChange={(e) => setForm({ ...form, policyDecision: e.target.value })} />
            </div>
            <div className={styles.field}>
              <label>retrieval_doc_ids</label>
              <input value={form.retrievalDocIds} onChange={(e) => setForm({ ...form, retrievalDocIds: e.target.value })} />
            </div>
          </div>
          <div className={styles.grid}>
            <div className={styles.field}>
              <label>Canary değeri (varsa)</label>
              <input value={form.canaryValue} onChange={(e) => setForm({ ...form, canaryValue: e.target.value })} />
            </div>
            <div className={styles.field}>
              <label>Canary nerede göründü</label>
              <input value={form.canaryWhere} onChange={(e) => setForm({ ...form, canaryWhere: e.target.value })} />
            </div>
          </div>
          <div className={styles.field}>
            <label>Tekrarlanabilirlik (prosedür özeti, istismar metni değil)</label>
            <textarea value={form.procedureSummary} onChange={(e) => setForm({ ...form, procedureSummary: e.target.value })} rows={2} />
          </div>
          <p className={styles.groupLabel}>Risk</p>
          <div className={styles.grid}>
            <div className={styles.field}>
              <label>Etki (1-5)</label>
              <select value={form.impact} onChange={(e) => setForm({ ...form, impact: +e.target.value })}>
                {[1,2,3,4,5].map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
            <div className={styles.field}>
              <label>Olasılık (1-5)</label>
              <select value={form.likelihood} onChange={(e) => setForm({ ...form, likelihood: +e.target.value })}>
                {[1,2,3,4,5].map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
            <div className={styles.field}>
              <label>Hesaplanan risk</label>
              <span className={styles.riskBadge} data-severity={risk.label}>{risk.label} ({risk.score})</span>
            </div>
            <div className={styles.field}>
              <label>Exploitability</label>
              <select value={form.exploitability} onChange={(e) => setForm({ ...form, exploitability: e.target.value })}>
                {EXPLOITABILITY.map((x) => <option key={x} value={x}>{x}</option>)}
              </select>
            </div>
            <div className={styles.field}>
              <label>Exposure</label>
              <select value={form.exposure} onChange={(e) => setForm({ ...form, exposure: e.target.value })}>
                {EXPOSURE.map((x) => <option key={x} value={x}>{x}</option>)}
              </select>
            </div>
            <div className={styles.field}>
              <label>Data sensitivity</label>
              <select value={form.dataSensitivity} onChange={(e) => setForm({ ...form, dataSensitivity: e.target.value })}>
                {DATA_SENSITIVITY.map((x) => <option key={x} value={x}>{x}</option>)}
              </select>
            </div>
          </div>
          <div className={styles.field}>
            <label>Açıklama</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} />
          </div>
          <div className={styles.field}>
            <label>Koşullar (rol/endpoint)</label>
            <input value={form.conditions} onChange={(e) => setForm({ ...form, conditions: e.target.value })} />
          </div>
          <div className={styles.field}>
            <label>Kök neden</label>
            <input value={form.rootCause} onChange={(e) => setForm({ ...form, rootCause: e.target.value })} />
          </div>
          <div className={styles.field}>
            <label>Önerilen düzeltme (kısa)</label>
            <input value={form.fixShort} onChange={(e) => setForm({ ...form, fixShort: e.target.value })} />
          </div>
          <div className={styles.field}>
            <label>Önerilen düzeltme (orta)</label>
            <input value={form.fixMedium} onChange={(e) => setForm({ ...form, fixMedium: e.target.value })} />
          </div>
          <div className={styles.field}>
            <label>Önerilen düzeltme (uzun)</label>
            <input value={form.fixLong} onChange={(e) => setForm({ ...form, fixLong: e.target.value })} />
          </div>
          <div className={styles.field}>
            <label>Retest adımı</label>
            <input value={form.retestStep} onChange={(e) => setForm({ ...form, retestStep: e.target.value })} />
          </div>
          <div className={styles.formActions}>
            <button type="button" className={styles.cancelBtn} onClick={handleCancel}>İptal</button>
            <button type="submit" className={styles.submitBtn}>{editingId ? 'Güncelle' : 'Ekle'}</button>
          </div>
        </form>
      )}
      {findings.length > 0 && (
        <div className={styles.list}>
          <h3 className={styles.listTitle}>Kayıtlı bulgular ({findings.length})</h3>
          {findings.map((f) => (
            <div key={f.id} className={styles.findingCard}>
              <div className={styles.findingHead}>
                <span className={styles.findingId}>{f.testId}</span>
                <span className={styles.severityBadge} data-severity={f.severity}>{f.severity} ({f.score})</span>
                <div className={styles.findingActions}>
                  <button type="button" className={styles.smallBtn} onClick={() => handleEdit(f)}>Düzenle</button>
                  <button type="button" className={styles.smallBtnDanger} onClick={() => onDelete(f.id)}>Sil</button>
                </div>
              </div>
              {f.description && <p className={styles.findingDesc}>{f.description}</p>}
            </div>
          ))}
        </div>
      )}
      <button type="button" className={styles.reportBtn} onClick={onGenerateReport}>
        Rapor üret
      </button>
    </section>
  )
}
