import { Clock, Download, Laptop, Monitor, Terminal } from 'lucide-react';
import { RELEASES_CONFIG } from '../config/releases';

const PLATFORM_ICONS = {
  Monitor,
  Terminal,
  Laptop,
};

export function Downloads() {
  return (
    <section id="downloads" className="section section--alt">
      <div className="container">
        <div className="section-heading">
          <span className="section-heading__label">Downloads</span>
          <h2 className="section-heading__title">
            Get {RELEASES_CONFIG.productName} {RELEASES_CONFIG.version}
          </h2>
          <p className="section-heading__subtitle">
            Official desktop release packages are published below as each platform build is
            verified and ready.
          </p>
        </div>

        <div className="downloads-grid">
          {RELEASES_CONFIG.platforms.map((platform) => {
            const Icon = PLATFORM_ICONS[platform.icon] || Monitor;
            const isReady = Boolean(platform.available && platform.downloadUrl);

            return (
              <article key={platform.id} className="download-card">
                <div className="download-card__header">
                  <div className="download-card__icon" aria-hidden="true">
                    <Icon size={24} />
                  </div>
                  <span
                    className={`status-badge ${
                      isReady ? 'status-badge--ready' : 'status-badge--soon'
                    }`}
                  >
                    <Clock size={12} aria-hidden="true" />
                    <span>{isReady ? 'Available' : platform.statusLabel}</span>
                  </span>
                </div>

                <h3 className="download-card__title">{platform.name}</h3>
                <div className="download-card__subtitle">{platform.subtitle}</div>
                <p className="download-card__notes">{platform.notes}</p>

                {(platform.packageSize || platform.systemRequirements) && (
                  <div className="download-card__specs">
                    {platform.packageSize && (
                      <div className="download-card__spec">
                        <span>Package size</span>
                        <span className="download-card__spec-value">
                          {platform.packageSize}
                        </span>
                      </div>
                    )}
                    {platform.systemRequirements && (
                      <div className="download-card__spec">
                        <span>Requirements</span>
                        <span className="download-card__spec-value">
                          {platform.systemRequirements}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {isReady ? (
                  <a
                    href={platform.downloadUrl}
                    className="btn btn--primary download-card__action"
                    rel="noopener noreferrer"
                  >
                    <Download size={16} aria-hidden="true" />
                    <span>Download for {platform.name}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="btn btn--disabled download-card__action"
                  >
                    <Clock size={16} aria-hidden="true" />
                    <span>{platform.statusLabel}</span>
                  </button>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
