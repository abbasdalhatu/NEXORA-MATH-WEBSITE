import { useState } from 'react';
import { ArrowUp, Cpu, ShieldCheck } from 'lucide-react';
import { CHAT_EXAMPLES } from '../data/content';
import './ChatPreview.css';

export function ChatPreview() {
  const [selectedId, setSelectedId] = useState(CHAT_EXAMPLES[0].id);
  const activeExample =
    CHAT_EXAMPLES.find((item) => item.id === selectedId) || CHAT_EXAMPLES[0];

  return (
    <div className="chat-preview" aria-label="NEXORA-MATH 1.4 chat interface preview">
      <div className="chat-preview__titlebar">
        <div className="chat-preview__window-controls" aria-hidden="true">
          <span className="chat-preview__dot" />
          <span className="chat-preview__dot" />
          <span className="chat-preview__dot" />
        </div>

        <span className="chat-preview__title">NEXORA-MATH 1.4 — Local Workspace</span>

        <span className="chat-preview__engine-badge">
          <Cpu size={13} aria-hidden="true" />
          <span>llama.cpp · Offline</span>
        </span>
      </div>

      <div className="chat-preview__layout">
        <aside className="chat-preview__sidebar" aria-label="Sample problem sessions">
          <div>
            <div className="chat-preview__sidebar-label">Sessions</div>
            <div className="chat-preview__sessions" role="tablist" aria-label="Math examples">
              {CHAT_EXAMPLES.map((example) => {
                const isActive = example.id === activeExample.id;
                return (
                  <button
                    key={example.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`chat-session-btn ${
                      isActive ? 'chat-session-btn--active' : ''
                    }`}
                    onClick={() => setSelectedId(example.id)}
                  >
                    <span className="chat-session-btn__topic">{example.topic}</span>
                    <span className="chat-session-btn__title">{example.sessionTitle}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="chat-preview__privacy-note">
            <ShieldCheck size={16} aria-hidden="true" />
            <span>Running locally. No cloud connection required.</span>
          </div>
        </aside>

        <div className="chat-preview__main" role="tabpanel">
          <div className="chat-messages">
            <div className="chat-msg chat-msg--user">
              <div className="chat-msg__avatar chat-msg__avatar--user" aria-hidden="true">
                You
              </div>
              <div className="chat-msg__bubble chat-msg__bubble--user">
                {activeExample.question}
              </div>
            </div>

            <div className="chat-msg">
              <div className="chat-msg__avatar chat-msg__avatar--ai" aria-hidden="true">
                <img src="/nexora-logo.png" alt="" className="chat-msg__avatar-img" />
              </div>
              <div className="chat-msg__bubble chat-msg__bubble--ai">
                <p className="chat-msg__intro">{activeExample.intro}</p>

                <div className="chat-steps">
                  {activeExample.steps.map((step) => (
                    <div key={step.label} className="chat-step">
                      <div className="chat-step__label">{step.label}</div>
                      <p className="chat-step__detail">{step.detail}</p>
                      <div className="chat-step__equation">{step.equation}</div>
                    </div>
                  ))}
                </div>

                <div className="chat-answer">
                  <span className="chat-answer__label">Final Answer</span>
                  <span className="chat-answer__value">{activeExample.answer}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="chat-composer" aria-hidden="true">
            <span className="chat-composer__placeholder">
              Ask a mathematical question offline...
            </span>
            <div className="chat-composer__right">
              <span className="chat-composer__mode">Local Mode</span>
              <span className="chat-composer__send">
                <ArrowUp size={15} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
