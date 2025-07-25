import React, { useState } from 'react';
import '../FAQs/FAQs.css';

const FAQs = () => (
    <section className="FAQs-section">
      <div className="glow-wrapper">
        <div className="gradient-glow"></div>
        <div className="glow-text">
          <h2>Frequently Asked Questions</h2>
          <p>Find answers to the most common questions about our AI Headshot Generator service.</p>
        </div>
      </div>
      <div className="faq-accordion-section">
        <FAQAccordion />
      </div>
    </section>
);

export default FAQs;

// FAQAccordion Component
const faqData = [
  {
    question: 'How long does it take to generate my headshot?',
    answer: '',
  },
  {
    question: 'Can I upload multiple photos at once?',
    answer: '',
  },
  {
    question: 'What types of headshots can I get?',
    answer: '',
  },
  {
    question: 'Can I use the headshot for commercial purposes?',
    answer: '',
  },
  {
    question: "What if I don't like the generated headshot?",
    answer:
      "If you're not satisfied with your headshot, you can contact us for revisions or try a different style.",
  },
];

function FAQAccordion() {
  const [openIndex, setOpenIndex] = React.useState(null);

  const handleToggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  // Split questions: first 3 left, last 2 right
  const leftQuestions = faqData.slice(0, 3);
  const rightQuestions = faqData.slice(3);

  return (
    <div className="faq-accordion-root">
      <div className="faq-accordion-grid">
        <div className="faq-accordion-col">
          {leftQuestions.map((item, idx) => (
            <FAQItem
              key={item.question}
              question={item.question}
              answer={item.answer}
              open={openIndex === idx}
              onClick={() => handleToggle(idx)}
              idx={idx}
            />
          ))}
        </div>
        <div className="faq-accordion-col">
          {rightQuestions.map((item, idx) => (
            <FAQItem
              key={item.question}
              question={item.question}
              answer={item.answer}
              open={openIndex === idx + 3}
              onClick={() => handleToggle(idx + 3)}
              idx={idx + 3}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function FAQItem({ question, answer, open, onClick }) {
  return open ? (
    <div className="faq-accordion-answer-card open">
      <div className="faq-accordion-answer-header" onClick={onClick}>
        <span className="faq-accordion-question-bold">{question}</span>
        <span className="faq-accordion-icon">−</span>
      </div>
      <div className="faq-accordion-answer-text">{answer || 'Answer coming soon.'}</div>
    </div>
  ) : (
    <div className="faq-accordion-item" onClick={onClick}>
      <span className="faq-accordion-question">{question}</span>
      <span className="faq-accordion-icon">+</span>
    </div>
  );
}