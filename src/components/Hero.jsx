import { ArrowRight, Download } from 'lucide-react';
import { ChatPreview } from './ChatPreview';

export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero__header">
          <img
            src="/nexora-logo.png"
            alt="NEXORA-MATH 1.4"
            className="hero__logo"
          />

          <div className="hero__indicators">
            <span className="indicator-pill indicator-pill--version">Version 1.4</span>
            <span className="indicator-pill indicator-pill--offline">
              <span className="indicator-pill__dot" aria-hidden="true" />
              <span>Offline AI</span>
            </span>
          </div>

          <h1 className="hero__title">
            Mathematics. <span className="hero__title-accent">Without limits.</span>
          </h1>

          <p className="hero__description">
            Meet NEXORA-MATH, your offline AI mathematics assistant. Solve problems,
            understand every step, and keep your mathematical work private.
          </p>

          <div className="hero__actions">
            <a href="#downloads" className="btn btn--primary btn--lg">
              <Download size={18} aria-hidden="true" />
              <span>Download NEXORA</span>
            </a>
            <a href="#features" className="btn btn--secondary btn--lg">
              <span>Explore features</span>
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <ChatPreview />
      </div>
    </section>
  );
}
