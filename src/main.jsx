import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Formulario from './components/Formulario.jsx'
import FormularioAtv from './components/FormularioAtv.jsx'
import './App.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FormularioAtv />
  </StrictMode>,
)
