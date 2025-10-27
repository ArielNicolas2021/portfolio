import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RoutesProvider } from './routes/RoutesProvider.jsx'
import './tailwind.css'
import './styles/style.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RoutesProvider />
  </StrictMode>
)
