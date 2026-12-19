import { Compass } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-box">
          <div className="about-box__tag">
            <Compass size={14} aria-hidden="true" />
            <span>Independent Project</span>
          </div>

          <h2 className="about-box__title">
            Making offline AI mathematics assistance accessible to everyone.
          </h2>

          <div className="about-box__paragraphs">
            <p>
              <strong>NEXORA-MATH</strong> is an <strong>independent project</strong> built
              with a focused purpose: giving students, educators, engineers, and lifelong
              learners a dependable mathematics assistant that runs directly on their own
              computer.
            </p>
            <p>
              Instead of locking problem-solving help behind recurring cloud subscriptions,
              API keys, or constant internet connectivity, NEXORA-MATH brings local inference
              with <strong>llama.cpp</strong> together with clear, step-by-step explanations
              so you can understand the reasoning behind every solution while keeping your work
              private.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
