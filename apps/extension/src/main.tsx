import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AssetCard } from '@repro/shared-assets'
import '@repro/shared-assets/styles.css'
import './styles.css'

function App() {
  return (
    <main className="extension-shell">
      <h1>CRXJS asset repro</h1>
      <p>
        This popup imports a source-only workspace package component. The package
        component imports image files from its own package.
      </p>
      <AssetCard />
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
