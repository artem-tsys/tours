import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.scss'
import { AppRouter } from "./app/router/router.tsx";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
	  <AppRouter />
  </StrictMode>,
)
