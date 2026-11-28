import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { photo } from '@/lib/gallery';
import { ukGrantComparisonRows, type EditorialSectionItem } from '@/lib/grants-ledger';

export function groupEditorialItems(items: EditorialSectionItem[]) {
  const groups: { style: 'feature' | 'triptych' | 'pair'; entries: EditorialSectionItem[] }[] = [];
  for (let offset = 0; offset < items.length;) {
    const remaining = items.length - offset;
    let style: 'feature' | 'triptych' | 'pair' = groups.length % 3 === 0 ? 'feature' : groups.length % 3 === 1 ? 'triptych' : 'pair';
    if (remaining === 1) style = 'feature';
    if (remaining === 2) style = 'pair';
    const count = style === 'feature' ? 1 : style === 'triptych' ? 3 : 2;
    groups.push({ style, entries: items.slice(offset, offset + count) });
    offset += count;
  }
  return groups;
}

export function EditorialSections({ items, heading }: { items: EditorialSectionItem[]; heading?: string }) {
  const groups = groupEditorialItems(items);
  return <section className="folio" aria-label={heading ?? 'WARMLEIGH briefings'}>
    {heading && <div className="container folio-heading"><div className="eyebrow">From the practice</div><h2>{heading}</h2></div>}
    {groups.map((group, index) => <div key={group.entries[0]?.id ?? index} className={`folio-band folio-band-${group.style} ${index % 2 ? 'folio-band-muted' : ''}`}>
      <div className={`container folio-group folio-${group.style}`}>
        {group.entries.map(s => <article key={s.id} id={s.id} className="folio-entry">
          <figure className="folio-photo"><img src={photo(s.img)} alt={s.alt} loading="lazy" /><figcaption>{s.caption}</figcaption></figure>
          <div className="folio-story">
            <div className="folio-kicker">{s.kicker}</div>
            <h3><Link to="/briefings/$id" params={{ id: s.id }}>{s.title}</Link></h3>
            <p className="folio-summary">{s.summary}</p>
            <p className="folio-detail">{s.detail}</p>
            <Button asChild variant={group.style === 'feature' ? 'light' : 'outline'} className="folio-link"><Link to="/briefings/$id" params={{ id: s.id }}>Read the full briefing <ArrowRight size={15} /></Link></Button>
          </div>
          <EditorialFacts item={s} />
        </article>)}
      </div>
    </div>)}
  </section>;
}

export function EditorialFacts({ item }: { item: EditorialSectionItem }) {
  if (!item.youPay && !item.grantValue && !item.eligibility) return null;
  return <dl className="folio-facts">
    {item.youPay && <div><dt>Household pays</dt><dd>{item.youPay}</dd></div>}
    {item.grantValue && <div><dt>Government funding</dt><dd>{item.grantValue}</dd></div>}
    {item.eligibility && <div><dt>Eligibility</dt><dd>{item.eligibility}</dd></div>}
  </dl>;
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
