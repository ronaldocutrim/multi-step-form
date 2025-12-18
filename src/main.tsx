import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MultiStepForm } from './multi-step-form';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div className="bg-neutral-blue-50 h-screen w-screen flex items-center justify-center">
      <MultiStepForm />
    </div>
  </StrictMode>,
);
