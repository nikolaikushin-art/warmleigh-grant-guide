import { createFileRoute, Link } from '@tanstack/react-router';
import { pageHead } from '@/lib/warmleigh-content';
import { briefingGroups, allBriefings } from '@/lib/all-briefings';
import { photo } from '@/lib/gallery';
import { FinalCta } from '@/components/warmleigh/site-shell';
export const Route = createFileRoute('/briefings/')({ head: () => pageHead('The Briefings Library', 'Every WARMLEIGH briefing on grants, household costs, British housing types and home energy improvements, each on its own page.'), component: BriefingsIndex });
function BriefingsIndex() {
  return <>
    <section className="mag-hero"><div className="mag-hero-copy container"><div className="eyebrow">The library</div><h1>{allBriefings.length} briefings for the British home.</h1><p>Each briefing stands on its own: the construction, the costs, what government contributes and what you pay.</p></div></section>
    {briefingGroups.map(g => <section className="section" key={g.title}><div className="container"><div className="eyebrow">{g.items.length} briefings</div><h2>{g.title}</h2><div className="br-grid">{g.items.map(b => <Link key={b.id} to="/briefings/$id" params={{ id: b.id }} className="br-card"><img src={photo(b.img)} alt={b.alt} loading="lazy" /><div className="card-kicker">{b.kicker}</div><h3>{b.title}</h3>{b.youPay && <p className="br-pay">You pay: {b.youPay}</p>}</Link>)}</div></div></section>)}
    <FinalCta />
  </>;
}
