import { ArrowRight } from 'lucide-react';
import { features } from '../data/features';

export function FeatureSummary() {
  return (
    <section className="nb-features" id="what-you-can-manage" aria-labelledby="nb-features-title">
      <div className="nb-wrap">
        <h2 id="nb-features-title">What you can manage</h2>
        <p className="nb-features__intro">Start with the question you need answered, then open the feature behind it.</p>
        <ul className="nb-cards">
          {features.map(({ id, icon: Icon, title, outcome, href, status }) => (
            <li key={id}>
              <a href={href}>
                <span className="nb-cards__icon"><Icon size={22} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{outcome}</p>
                {status === 'planned' && <span className="nb-tag">Planned</span>}
                <span className="nb-cards__more">See details <ArrowRight size={16} aria-hidden="true" /></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
