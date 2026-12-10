import { useState } from "react";
import { qaItems, QAItem } from "../data/profile";

function QAColumn({
  heading,
  items,
  openIds,
  onToggle,
}: {
  heading: string;
  items: QAItem[];
  openIds: Record<string, boolean>;
  onToggle: (id: string) => void;
}) {
  return (
    <div>
      <h3 className="sub-heading">{heading}</h3>
      <div className="qa-list">
        {items.map((item) => {
          const isOpen = Boolean(openIds[item.id]);
          return (
            <div key={item.id} className="qa-item">
              <button
                type="button"
                className="qa-trigger"
                aria-expanded={isOpen}
                onClick={() => onToggle(item.id)}
              >
                <span className="qa-question">{item.question}</span>
                <span className="qa-icon" aria-hidden="true">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
              {isOpen && <p className="qa-answer">{item.answer}</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function InterviewQA() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    "developer-motivation": true,
    "hands-on-curiosities": true,
  });

  const workItems = qaItems.filter((item) => item.category === "work");
  const personalItems = qaItems.filter((item) => item.category === "personal");

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="section" id="qa" aria-labelledby="qa-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="mono-label">04 / Beyond the Code</span>
            <h2 id="qa-heading" className="section-title">
              Notes on engineering &amp; life.
            </h2>
          </div>
          <p className="section-intro">
            What keeps me engaged day to day—from shipping mobile products and
            hardware-connected software to tennis and astrophotography.
          </p>
        </div>

        <div className="qa-columns">
          <QAColumn
            heading="At the keyboard"
            items={workItems}
            openIds={openIds}
            onToggle={toggleItem}
          />
          <QAColumn
            heading="Off the clock"
            items={personalItems}
            openIds={openIds}
            onToggle={toggleItem}
          />
        </div>
      </div>
    </section>
  );
}
