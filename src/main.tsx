import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MultiStepForm } from './multi-step-form'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MultiStepForm />
  </StrictMode>,
)
