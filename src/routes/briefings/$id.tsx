import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { findBriefing, allBriefings } from '@/lib/all-briefings';
import { photo } from '@/lib/gallery';
import { FinalCta } from '@/components/warmleigh/site-shell';
export const Route = createFileRoute('/briefings/$id')({
  loader: ({ params }) => { const b = findBriefing(params.id); if (!b) throw notFound(); return { id: b.id }; },
  head: ({ loaderData }) => { const b = loaderData ? findBriefing(loaderData.id) : undefined; const t = b ? `${b.title} | WARMLEIGH` : 'Briefing unavailable | WARMLEIGH'; const d = b?.summary ?? 'WARMLEIGH briefing'; return { meta: [{ title: t }, { name: 'description', content: d }, { property: 'og:title', content: t }, { property: 'og:description', content: d }, { property: 'og:type', content: 'article' }, { name: 'twitter:card', content: 'summary_large_image' }, ...(b ? [] : [{ name: 'robots', content: 'noindex' }])] }; },
  notFoundComponent: () => <section className="section"><div className="container"><h1>Briefing not found.</h1><Link to="/briefings" className="text-link">All briefings</Link></div></section>,
  component: BriefingPage,
});
function BriefingPage() {
  const { id } = Route.useLoaderData();
  const b = findBriefing(id)!;
  const same = allBriefings.filter(x => x.group === b.group && x.id !== b.id);
  const related = (same.length >= 3 ? same : [...same, ...allBriefings.filter(x => x.id !== b.id && x.group !== b.group)]).slice(0, 3);
  return <>
    <section className="detail-hero"><img src={photo(b.img)} alt={b.alt} /><div className="container detail-hero-copy"><Link to="/briefings" className="crumb">Briefings / {b.group}</Link><h1>{b.title}</h1><p>{b.summary}</p></div></section>
    <section className="section"><div className="container detail-grid">
      <div className="detail-prose">
        <div className="detail-part"><h2>{b.kicker}</h2><p>{b.summary}</p></div>
        <div className="detail-part"><h2>In detail</h2><p>{b.detail}</p></div>
        <div className="detail-part"><h2>How WARMLEIGH helps</h2><p>We review your property and circumstances, explain which published route applies and help you prepare the documents your local authority or installer will ask for — independently, and without commission.</p></div>
        <div className="notice">Figures are indicative. Final eligibility and funding are always confirmed by the scheme administrator after a qualified assessment.</div>
        <Button asChild size="lg"><Link to="/eligibility">Check Your Eligibility <ArrowRight /></Link></Button>
      </div>
      <aside className="detail-aside">
        <figure className="aside-plate"><img src={photo(b.img)} alt={b.alt} /><figcaption>{b.caption}</figcaption></figure>
        <div className="aside-spec"><div className="card-kicker">At a glance</div><h3>{b.kicker}</h3><dl>
          <div><dt>Household pays</dt><dd>{b.youPay ?? 'Depends on assessment'}</dd></div>
          <div><dt>Government funding</dt><dd>{b.grantValue ?? 'Confirmed by the administrator'}</dd></div>
          <div><dt>Eligibility</dt><dd>{b.eligibility ?? 'Subject to published scheme rules'}</dd></div>
        </dl></div>
      </aside>
    </div></section>
    <section className="section"><div className="container"><div className="eyebrow">Continue reading</div><h2>Related briefings.</h2><div className="br-grid">{related.map(r => <Link key={r.id} to="/briefings/$id" params={{ id: r.id }} className="br-card"><img src={photo(r.img)} alt={r.alt} loading="lazy" /><div className="card-kicker">{r.kicker}</div><h3>{r.title}</h3></Link>)}</div></div></section>
    <FinalCta />
  </>;
}
