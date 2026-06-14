import { createRoot } from 'react-dom/client'
import { AssetCard } from '@repro/shared-assets'
import '@repro/shared-assets/styles.css'
import './content.css'

const host = document.createElement('div')
host.id = 'crxjs-monorepo-asset-repro'
document.documentElement.append(host)

const shadow = host.attachShadow({ mode: 'open' })
const mount = document.createElement('div')
shadow.append(mount)

createRoot(mount).render(
  <div className="content-repro-panel">
    <AssetCard />
  </div>,
)
