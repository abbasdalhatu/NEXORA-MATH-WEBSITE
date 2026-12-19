import { Download, FolderArchive, Sparkles } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/content';

const STEP_ICONS = {
  Download,
  FolderArchive,
  Sparkles,
};

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section">
      <div className="container">
        <div className="section-heading">
          <span className="section-heading__label">How it works</span>
          <h2 className="section-heading__title">Up and running in three simple steps.</h2>
          <p className="section-heading__subtitle">
            No cloud account, API key, or online subscription required. Set up once and solve
            mathematics offline.
          </p>
        </div>

        <div className="steps-grid">
          {HOW_IT_WORKS_STEPS.map((item) => {
            const Icon = STEP_ICONS[item.icon] || Sparkles;
            return (
              <article key={item.step} className="step-card">
                <div className="step-card__top">
                  <span className="step-card__badge">{item.step}</span>
                  <Icon size={22} className="step-card__icon" aria-hidden="true" />
                </div>
                <h3 className="step-card__title">{item.title}</h3>
                <p className="step-card__description">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
