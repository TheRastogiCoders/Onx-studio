import { faqs } from '../data/faqs';
import Reveal from './motion/Reveal';
import './Faq.css';

export default function Faq() {
  return (
    <section id="faq" className="faq" aria-labelledby="faq-heading">
      <div className="faq-inner section">
        <Reveal className="section-head">
          <p className="section-label">Answers</p>
          <h2 id="faq-heading" className="section-title">
            Common <span>questions</span>
          </h2>
          <p className="section-lede">
            What the studio does, who it is for, and how a project starts.
          </p>
        </Reveal>

        <div className="faq-list">
          {faqs.map((item, i) => (
            <Reveal key={item.question} delay={i * 0.04}>
              <details className="faq-item" name="studio-faq">
                <summary className="faq-q">{item.question}</summary>
                <p className="faq-a">{item.answer}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
