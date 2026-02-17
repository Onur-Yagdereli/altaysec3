import { useState } from 'react'
import { Layout } from './components/Layout'
import { GateForm } from './components/GateForm'
import { RoEScreen } from './components/RoEScreen'
import { TestPlan } from './components/TestPlan'
import { Findings } from './components/Findings'
import { Report } from './components/Report'

const STEPS = {
  GATE: 'gate',
  ROE: 'roe',
  PLAN: 'plan',
  FINDINGS: 'findings',
  REPORT: 'report',
}

const STEP_LABELS = {
  gate: '1. Giriş Kapısı',
  roe: '2. RoE',
  plan: '3. Test planı',
  findings: '4. Bulgu girişi',
  report: '5. Rapor',
}

export default function App() {
  const [step, setStep] = useState(STEPS.GATE)
  const [gate, setGate] = useState(null)
  const [roeAccepted, setRoeAccepted] = useState(false)
  const [findings, setFindings] = useState([])

  const handleGateSubmit = (data) => {
    if (!data.authorized) {
      setGate({ ...data, limited: true })
      setStep(STEPS.ROE)
      return
    }
    setGate(data)
    setStep(STEPS.ROE)
  }

  const handleRoeAccept = () => {
    setRoeAccepted(true)
    setStep(STEPS.PLAN)
  }

  const handleAddFinding = (finding) => {
    setFindings((prev) => [...prev, { ...finding, id: `F-${Date.now()}-${prev.length}` }])
  }

  const handleUpdateFinding = (id, updates) => {
    setFindings((prev) => prev.map((f) => (f.id === id ? { ...f, ...updates } : f)))
  }

  const handleDeleteFinding = (id) => {
    setFindings((prev) => prev.filter((f) => f.id !== id))
  }

  return (
    <Layout step={step} stepLabels={STEP_LABELS}>
      {step === STEPS.GATE && (
        <GateForm onSubmit={handleGateSubmit} />
      )}
      {step === STEPS.ROE && (
        <RoEScreen
          onAccept={handleRoeAccept}
          authorized={gate?.authorized}
          limited={gate?.limited}
        />
      )}
      {step === STEPS.PLAN && (
        <TestPlan
          gate={gate}
          onNext={() => setStep(STEPS.FINDINGS)}
          roeAccepted={roeAccepted}
        />
      )}
      {step === STEPS.FINDINGS && (
        <Findings
          gate={gate}
          findings={findings}
          onAdd={handleAddFinding}
          onUpdate={handleUpdateFinding}
          onDelete={handleDeleteFinding}
          onGenerateReport={() => setStep(STEPS.REPORT)}
        />
      )}
      {step === STEPS.REPORT && (
        <Report
          gate={gate}
          findings={findings}
          onBack={() => setStep(STEPS.FINDINGS)}
        />
      )}
    </Layout>
  )
}
