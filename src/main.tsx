import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Home from './Home.tsx'
import { ArticlesPage } from './IndexPages.tsx'
import './styles.css'

const path = window.location.pathname.replace(/\/+$/, '')
const Page = path === '/articles' ? ArticlesPage : Home

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Page />
  </StrictMode>,
)
