import { Cpu, KeyRound, ListChecks, ShieldCheck, Sigma, WifiOff } from 'lucide-react';
import { FEATURES } from '../data/content';

const FEATURE_ICONS = {
  WifiOff,
  ShieldCheck,
  ListChecks,
  Sigma,
  KeyRound,
  Cpu,
};

export function Features() {
  return (
    <section id="features" className="section section--alt">
      <div className="container">
        <div className="section-heading">
          <span className="section-heading__label">Features</span>
          <h2 className="section-heading__title">
            Private mathematical reasoning, built to run locally.
          </h2>
          <p className="section-heading__subtitle">
            Everything you need to work through complex problems at your own pace—without
            relying on cloud AI services.
          </p>
        </div>

        <div className="features-grid">
          {FEATURES.map((feature) => {
            const Icon = FEATURE_ICONS[feature.icon] || Cpu;
            return (
              <article key={feature.id} className="feature-card">
                <div className="feature-card__icon" aria-hidden="true">
                  <Icon size={22} />
                </div>
                <h3 className="feature-card__title">{feature.title}</h3>
                <p className="feature-card__description">{feature.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
