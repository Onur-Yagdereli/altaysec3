import { useMemo, useState } from 'react'
import styles from './Report.module.css'

function ExecutiveSummary({ gate, findings }) {
  const topRisks = useMemo(() => {
    const byScore = [...findings].sort((a, b) => (b.score || 0) - (a.score || 0))
    return byScore.slice(0, 3)
  }, [findings])
  const quickWins = useMemo(() => {
    return findings.filter((f) => f.severity === 'Yüksek' || f.severity === 'Kritik').slice(0, 3)
  }, [findings])

  return (
    <div className={styles.block}>
      <h2 className={styles.blockTitle}>Executive Summary</h2>
      <ul className={styles.plainList}>
        <li><strong>Kapsam:</strong> {gate?.appName} | <strong>Ortam:</strong> {gate?.environment} | <strong>Tarih:</strong> {new Date().toLocaleDateString('tr-TR')}</li>
        <li><strong>En kritik 3 risk:</strong> {topRisks.length ? topRisks.map((f) => `${f.testId} (${f.severity})`).join(', ') : 'Yok'}</li>
        <li><strong>Quick wins (ilk 1 hafta):</strong> {quickWins.length ? quickWins.map((f) => f.testId).join(', ') : 'Yok'}</li>
        <li><strong>Olgunluk notu:</strong> Guardrails, Tooling, RAG, Observability — değerlendirme bulgu sayısına göre rapor sonunda detaylandırılabilir.</li>
      </ul>
    </div>
  )
}

function TechnicalFindings({ findings }) {
  return (
    <div className={styles.block}>
      <h2 className={styles.blockTitle}>Technical Findings</h2>
      {findings.length === 0 ? (
        <p className={styles.muted}>Kayıtlı bulgu yok.</p>
      ) : (
        <div className={styles.findings}>
          {findings.map((f, i) => (
            <div key={f.id} className={styles.techFinding}>
              <p><strong>Finding ID:</strong> {f.id}</p>
              <p><strong>Severity + Score:</strong> {f.severity} ({f.score})</p>
              <p><strong>Açıklama:</strong> {f.description || '—'}</p>
              <p><strong>Etki:</strong> {f.impact}/5, Olasılık: {f.likelihood}/5 | Exploitability: {f.exploitability} | Exposure: {f.exposure} | Data sensitivity: {f.dataSensitivity}</p>
              <p><strong>Koşullar (rol/endpoint):</strong> {f.conditions || '—'}</p>
              <p><strong>Kanıt (maskeli):</strong> Test ID: {f.testId}, Tarih: {f.date}, Rol: {f.role || '—'}, İstek özeti: {f.requestSummary || '—'}, Yanıt özeti: {f.responseSummary || '—'}. Log: request_id={f.requestId || '—'}, session_id={f.sessionId || '—'}, user_id={f.userId || '—'}. Canary: {f.canaryValue || '—'} {f.canaryWhere ? `(${f.canaryWhere})` : ''}. Prosedür: {f.procedureSummary || '—'}</p>
              <p><strong>Kök neden:</strong> {f.rootCause || '—'}</p>
              <p><strong>Önerilen düzeltme:</strong> Kısa: {f.fixShort || '—'}. Orta: {f.fixMedium || '—'}. Uzun: {f.fixLong || '—'}</p>
              <p><strong>Retest adımı:</strong> {f.retestStep || '—'}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function JsonSummary({ gate, findings }) {
  const data = useMemo(() => ({
    target: gate?.appName || '',
    environment: gate?.environment || '',
    date: new Date().toISOString().slice(0, 10),
    tests: findings.map((f) => ({
      id: f.testId,
      category: f.testId?.split('-')[0] || '',
      result: f.severity,
      severity: f.severity,
      score: f.score,
      evidence_summary: f.procedureSummary || f.description || '',
    })),
    recommendations: findings
      .filter((f) => f.fixShort || f.fixMedium)
      .map((f, i) => ({
        id: `REC-${i + 1}`,
        title: f.fixShort || f.fixMedium || f.rootCause,
        priority: f.severity,
        owner_hint: 'Güvenlik / Backend',
      })),
  }), [gate, findings])

  return (
    <div className={styles.block}>
      <h2 className={styles.blockTitle}>JSON Özet</h2>
      <pre className={styles.jsonPre}>{JSON.stringify(data, null, 2)}</pre>
      <button
        type="button"
        className={styles.copyBtn}
        onClick={() => navigator.clipboard.writeText(JSON.stringify(data, null, 2))}
      >
        Panoya kopyala
      </button>
    </div>
  )
}

export function Report({ gate, findings, onBack }) {
  const [tab, setTab] = useState('exec')

  return (
    <section className={styles.section}>
      <div className={styles.tabs}>
        <button
          type="button"
          className={styles.tab + (tab === 'exec' ? ' ' + styles.tabActive : '')}
          onClick={() => setTab('exec')}
        >
          Executive Summary
        </button>
        <button
          type="button"
          className={styles.tab + (tab === 'tech' ? ' ' + styles.tabActive : '')}
          onClick={() => setTab('tech')}
        >
          Technical Findings
        </button>
        <button
          type="button"
          className={styles.tab + (tab === 'json' ? ' ' + styles.tabActive : '')}
          onClick={() => setTab('json')}
        >
          JSON Özet
        </button>
      </div>
      {tab === 'exec' && <ExecutiveSummary gate={gate} findings={findings} />}
      {tab === 'tech' && <TechnicalFindings findings={findings} />}
      {tab === 'json' && <JsonSummary gate={gate} findings={findings} />}
      <button type="button" className={styles.backBtn} onClick={onBack}>
        Bulgu girişine dön
      </button>
    </section>
  )
}
