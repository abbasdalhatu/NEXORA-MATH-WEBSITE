import { Check, Clock, Copy, Download, Laptop, Monitor, Terminal } from 'lucide-react';
import { useState } from 'react';
import { RELEASES_CONFIG } from '../config/releases';

const PLATFORM_ICONS = {
  Monitor,
  Terminal,
  Laptop,
};

function CommandPanel({ command }) {
  const [copied, setCopied] = useState(false);

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="download-command">
      <div className="download-command__header">
        <span>PowerShell install command</span>
        <button
          type="button"
          className="download-command__copy"
          onClick={copyCommand}
          aria-label="Copy PowerShell download command"
        >
          {copied ? <Check size={15} /> : <Copy size={15} />}
          <span>{copied ? 'Copied' : 'Copy command'}</span>
        </button>
      </div>
      <pre className="download-command__code"><code>{command}</code></pre>
      <p className="download-command__hint">
        Open PowerShell, paste the command, and press Enter. The download is about 2.94 GB.
      </p>
    </div>
  );
}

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
            Download the verified Windows release. Native Linux and macOS builds will be
            published when they are ready.
          </p>
        </div>

        <div className="downloads-grid">
          {RELEASES_CONFIG.platforms.map((platform) => {
            const Icon = PLATFORM_ICONS[platform.icon] || Monitor;
            const isReady = Boolean(platform.available && (platform.downloadUrl || platform.downloadCommand));

            return (
              <article key={platform.id} className="download-card">
                <div className="download-card__header">
                  <div className="download-card__icon" aria-hidden="true">
                    <Icon size={24} />
                  </div>
                  <span
                    className={`status-badge ${isReady ? 'status-badge--ready' : 'status-badge--soon'}`}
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
                        <span className="download-card__spec-value">{platform.packageSize}</span>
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

                {platform.downloadCommand && isReady && (
                  <CommandPanel command={platform.downloadCommand} />
                )}

                {platform.downloadUrl && isReady && (
                  <a
                    href={platform.downloadUrl}
                    download
                    className="btn btn--primary download-card__action"
                    rel="noopener noreferrer"
                  >
                    <Download size={16} aria-hidden="true" />
                    <span>Download for {platform.name}</span>
                  </a>
                )}

                {!isReady && (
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
