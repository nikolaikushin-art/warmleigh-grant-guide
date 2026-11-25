import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { photo } from '@/lib/gallery';
import { ukGrantComparisonRows, type EditorialSectionItem } from '@/lib/grants-ledger';

export function EditorialSections({ items, heading }: { items: EditorialSectionItem[]; heading?: string }) {
  return <section className="ed-wrap">
    {heading && <div className="container ed-heading"><div className="eyebrow">Further reading</div><h2>{heading}</h2></div>}
    {items.map((s, i) => <article key={s.id} id={s.id} className={`ed ed-${s.layout} ${s.flip ? 'flip' : ''}`}>
      <figure className="ed-fig"><img src={photo(s.img)} alt={s.alt} loading="lazy" /><figcaption>{s.caption}</figcaption></figure>
      <div className="ed-copy">
        <div className="ed-kicker"><span>{String(i + 1).padStart(2, '0')}</span>{s.kicker}</div>
        <h3>{s.title}</h3>
        <p>{s.summary}</p>
        <p className="ed-detail">{s.detail}</p>
        {(s.youPay || s.grantValue || s.eligibility) && <dl className="ed-ledger">
          {s.youPay && <div><dt>Household pays</dt><dd>{s.youPay}</dd></div>}
          {s.grantValue && <div><dt>Government funding</dt><dd>{s.grantValue}</dd></div>}
          {s.eligibility && <div><dt>Eligibility</dt><dd>{s.eligibility}</dd></div>}
        </dl>}
        {s.ctaTo && (s.ctaTo === '/home-improvements/heat-pumps' ? <Link to="/home-improvements/$slug" params={{ slug: 'heat-pumps' }} className="text-link">{s.ctaLabel ?? 'Find out more'} <ArrowRight size={14} /></Link> : <Link to={s.ctaTo} className="text-link">{s.ctaLabel ?? 'Find out more'} <ArrowRight size={14} /></Link>)}
      </div>
    </article>)}
  </section>;
}

export function GrantComparison() {
  return <section className="section"><div className="container">
    <div className="eyebrow">Every scheme at a glance</div>
    <h2>What government pays — and what you pay.</h2>
    <p className="lead">Indicative figures for the principal home energy schemes in England. Final amounts are always confirmed by the scheme administrator after assessment.</p>
    <div className="cmp-table"><table><thead><tr><th>Scheme</th><th>Government contribution</th><th>Household pays</th><th>Who qualifies</th></tr></thead>
      <tbody>{ukGrantComparisonRows.map(r => <tr key={r.scheme}><th scope="row">{r.scheme}</th><td>{r.grantCap}</td><td>{r.youPay}</td><td>{r.criteria}</td></tr>)}</tbody></table></div>
    <p className="small-note">Illustrative guidance only. WARMLEIGH is an independent advisory and does not award grants.</p>
  </div></section>;
}
