import badgeUrl from './assets/badge.svg'
import tileUrl from './assets/tile.png'

export function AssetCard() {
  return (
    <section className="asset-card">
      <div className="asset-card__media">
        <img src={tileUrl} alt="PNG asset from shared package" />
      </div>
      <div className="asset-card__body">
        <img className="asset-card__badge" src={badgeUrl} alt="" />
        <div>
          <h2>Shared package component</h2>
          <p>
            Both images are imported by
            <code> packages/shared-assets/src/index.tsx</code>.
          </p>
        </div>
      </div>
    </section>
  )
}
