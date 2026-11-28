import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { improvements, articles, stages, verified } from '@/lib/warmleigh-content';
import { photo } from '@/lib/gallery';
import { Faqs, Sources } from './shared';
import { EnquiryForm } from './enquiry-form';
import { EligibilityChecker } from './eligibility-checker';
import { FinalCta } from './site-shell';
import { EditorialSections, GrantComparison } from './editorial';
import { moreFor } from '@/lib/briefings-more';
import { grantExpansionSections } from '@/lib/grants-ledger';
import { improvementsExpansionSections, howExpansionSections, eligibilityExpansionSections, aboutExpansionSections, resourcesExpansionSections, contactExpansionSections } from '@/lib/editorial-sections';
import { chaptersFor } from '@/lib/improvement-chapters';

const P = (n: string, alt: string, cls = '', key?: string) => <img key={key} src={photo(n)} alt={alt} loading="lazy" className={cls} />;

const improvementCosts: Record<string, string> = {
  'roof-insulation': '£2,500–£6,000',
  'loft-insulation': '£900–£1,800',
  'flat-roof-insulation': '£1,800–£4,500',
  'pitched-roof-insulation': '£3,000–£6,000',
  'wall-insulation': '£1,000–£14,000',
  'cavity-wall-insulation': '£1,000–£2,500',
  'internal-wall-insulation': '£8,000–£14,000',
  'external-wall-insulation': '£10,000–£18,000',
  'underfloor-insulation': '£1,500–£3,500',
  'solar-panels': '£5,500–£8,500',
  'solar-battery-storage': '£2,500–£4,500',
  'heat-pumps': '£10,000–£14,500 before grants',
  'heating-improvements': '£150–£2,500',
};

/* THE GRANT — full-bleed British market-town hero + four institutional chapters */
export function GrantPage() {
  const chapters = [
    ['grant-consultation', 'Who the scheme is for', 'Privately owned homes in England, ordinarily rated EPC D to G, where gross household income is £36,000 or less — or where another published pathway applies, such as an eligible postcode area or a qualifying means-tested benefit.'],
    ['grant-paperwork', 'What the funding allocations mean', 'Published July 2026 GOV.UK guidance sets two project-average cost caps of £16,600: one for energy-performance measures and one for low-carbon heating. They operate as averages across a local authority’s programme — never as a personal entitlement or a direct cash payment.'],
    ['grant-surveyor', 'Who assesses and approves', 'Participating local authorities and their appointed delivery partners carry out the technical retrofit assessment, confirm household eligibility and authorise the final schedule of works. WARMLEIGH acts solely as an independent adviser and awards no funding.'],
    ['grant-delivery-window', 'Delivery window to 31 March 2028', 'Council allocations vary across England and some local authorities operate waiting lists or pause applications before the published close. Preparing accurate property details early avoids avoidable delay.'],
  ] as [string, string, string][];
  return <>
    <section className="cine-hero"><img src={photo('grant-market-town')} alt="Traditional English market town high street of brick and stone townhouses" /><div className="container cine-copy"><div className="eyebrow">The programme</div><h1>The Warm Homes:<br /><em>Local Grant.</em></h1><p>Government-backed funding for assessed fabric and heating improvements in eligible English homes.</p></div><div className="cine-figures"><div><strong>£16,600</strong><span>Energy-performance average cap</span></div><div><strong>£16,600</strong><span>Low-carbon heating average cap</span></div><div><strong>£36,000</strong><span>Usual gross income threshold</span></div></div></section>
    <section className="chapters container">{chapters.map(([img, h, t], i) => <article className="chapter" key={h}><div className="chapter-img">{P(img, h)}</div><div className="chapter-copy"><span className="chapter-no">Chapter {['I', 'II', 'III', 'IV'][i]}</span><h2>{h}</h2><p>{t}</p></div></article>)}</section>
    <section className="grant-strip">{[['grant-strip-1', 'Kentish red-brick Victorian terraced houses with slate roofs'], ['grant-strip-2', 'Traditional Cotswold honey-stone English cottage'], ['grant-strip-3', 'Restored Victorian bay-fronted semi-detached English house'], ['grant-strip-4', 'Warm English period hallway with timber floorboards and cast-iron radiator']].map(([n, alt]) => P(n!, alt!, '', n))}</section>
    <GrantComparison />
    <EditorialSections items={[...grantExpansionSections, ...moreFor('grant')]} heading="Every grant, every payment, explained." />
    <section className="section"><div className="container narrow"><h2>Questions households ask.</h2><Faqs /><Sources /></div></section>
    <FinalCta />
  </>;
}

/* HOME IMPROVEMENTS INDEX — institutional catalogue with dedicated photography per measure */
export function ImprovementsIndex() {
  return <>
    <section className="mag-hero"><div className="mag-hero-copy container"><div className="eyebrow">Building fabric &amp; systems</div><h1>Thirteen measured ways to a warmer home.</h1><p>Every improvement begins with the construction in front of us — its masonry, roof structure, ventilation and heating demand.</p></div><div className="mag-hero-row">{[['imp-hero-1', 'Traditional British clay roof tile, Welsh slate, wood-fibre insulation and lime plaster samples'], ['imp-hero-2', 'Pitched English clay-tile and Welsh slate rooftops in morning mist'], ['imp-hero-3', 'Traditional English Flemish-bond handmade red brickwork with lime mortar'], ['imp-hero-4', 'Spotless English utility room with lagged copper heating pipework and insulated cylinder']].map(([n, alt]) => P(n!, alt!, '', n))}</div></section>
    <section className="mag-list container">{improvements.map((i, idx) => <Link key={i.slug} to="/home-improvements/$slug" params={{ slug: i.slug }} className={`mag-row ${idx % 2 ? 'flip' : ''}`}><div className="mag-row-img">{P(`imp-${i.slug}-0`, i.title)}</div><div className="mag-row-copy"><span className="mag-no">{String(idx + 1).padStart(2, '0')}</span><div className="card-kicker">{i.category}</div><h2>{i.title}</h2><p>{i.intro}</p><span className="text-link">Read the guide <ArrowRight size={14} /></span></div></Link>)}</section>
    <EditorialSections items={[...improvementsExpansionSections, ...moreFor('imp')]} heading="Costs, construction types and what you pay." />
    <FinalCta />
  </>;
}

/* IMPROVEMENT DETAIL — full-bleed hero, clean two-column editorial body & technical plate */
export function ImprovementDetail({ slug }: { slug: string }) {
  const i = improvements.find(x => x.slug === slug);
  if (!i) return <section className="section"><div className="container"><h1>Guide not found.</h1><Link to="/home-improvements" className="text-link">All improvements</Link></div></section>;
  const idx = improvements.indexOf(i); const next = improvements[(idx + 1) % improvements.length]!;
  const parts = [['What it involves', i.involves], ['Thermal performance', i.performance], ['Suitability for British homes', i.suitable], ['The technical assessment', i.assessment], ['Accredited installation', i.installation]] as const;
  return <>
    <section className="detail-hero"><img src={photo(`imp-${i.slug}-0`)} alt={i.title} /><div className="container detail-hero-copy"><Link to="/home-improvements" className="crumb">Home improvements / {i.category}</Link><h1>{i.title}</h1><p>{i.intro}</p></div></section>
    <section className="section">
      <div className="container detail-grid">
        <div className="detail-prose">
          {parts.map(([h, t]) => <div className="detail-part" key={h}><h2>{h}</h2><p>{t}</p></div>)}
          <div className="notice">Funded measures are always subject to a qualified property survey, current scheme rules and your local authority’s available budget.</div>
          <Button asChild size="lg"><Link to="/eligibility">Check Your Eligibility <ArrowRight /></Link></Button>
        </div>
        <aside className="detail-aside">
          <figure className="aside-plate">{P(`imp-${i.slug}-1`, `${i.title} technical detail`)}<figcaption>Technical detail — {i.title}</figcaption></figure>
          <div className="aside-spec">
            <div className="card-kicker">Scheme specification</div>
            <h3>{i.title}</h3>
            <dl>
              <div><dt>Discipline</dt><dd>{i.category}</dd></div>
              <div><dt>Typical self-funded cost</dt><dd>{improvementCosts[i.slug] ?? 'Confirmed after survey'}</dd></div>
              <div><dt>Eligible Local Grant outlay</dt><dd>£0 on approved works</dd></div>
              {i.slug === 'heat-pumps' && <div><dt>Boiler Upgrade Scheme</dt><dd>£7,500 deducted by an MCS installer</dd></div>}
              <div><dt>Delivery framework</dt><dd>PAS 2035 / TrustMark{i.category !== 'Insulation' ? ' & MCS' : ''}</dd></div>
              <div><dt>Prerequisite</dt><dd>Qualified local authority retrofit assessment</dd></div>
            </dl>
            <p className="small-note">Self-funded figures are indicative market ranges, not quotations. Approved funded works remain subject to survey and scheme rules.</p>
            <Link to="/the-grant" className="text-link">Read the Warm Homes: Local Grant briefing <ArrowRight size={13} /></Link>
          </div>
        </aside>
      </div>
    </section>
    <EditorialSections items={chaptersFor(i.slug)} heading={`${i.title}: the details that matter.`} />
    <Link to="/home-improvements/$slug" params={{ slug: next.slug }} className="next-guide"><img src={photo(`imp-${next.slug}-0`)} alt={next.title} /><div><span>Next guide</span><h2>{next.title} <ArrowRight /></h2></div></Link>
    <FinalCta />
  </>;
}

/* ELIGIBILITY — split screen: checker + calm architectural plates */
export function EligibilityPage() {
  return <><section className="split-screen"><div className="split-form"><div className="eyebrow">Preliminary check</div><h1>Could your home qualify?</h1><p className="lead">Answer a handful of straightforward questions about your property and household. This check provides independent guidance only — formal decisions rest with your local authority.</p><EligibilityChecker /></div><div className="split-photos">{[['elig-doorway', 'Georgian townhouse front door painted deep burgundy'], ['elig-epc-study', 'Homeowner reviewing Energy Performance Certificate records beside a Georgian sash window'], ['elig-english-lane', 'Quiet English residential street of Victorian and Edwardian red-brick houses']].map(([n, alt]) => P(n!, alt!, '', n))}</div></section><GrantComparison /><EditorialSections items={[...eligibilityExpansionSections, ...moreFor('elig')]} heading="The criteria, in plain English." /><FinalCta /></>;
}

/* HOW IT WORKS — documentary five-stage timeline */
export function HowPage() {
  const stagePhotos = ['how-0', 'how-1', 'how-stage-assessment', 'how-2', 'how-3'];
  return <>
    <section className="how-hero"><div className="container"><div className="eyebrow">The process</div><h1>From initial enquiry<br />to a warmer winter.</h1></div>{P('how-4', 'Warm British Victorian sitting room at dusk with rain against the sash window', 'how-hero-img')}</section>
    <section className="timeline container">{stages.map((s, i) => <div className={`tl-step ${i % 2 ? 'flip' : ''}`} key={s.title}><div className="tl-img">{P(stagePhotos[i]!, s.title)}</div><div className="tl-dot">{i + 1}</div><div className="tl-copy"><span className="process-owner">{s.owner}</span><h2>{s.title}</h2><p>{s.text}</p></div></div>)}</section>
    <EditorialSections items={[...howExpansionSections, ...moreFor('how')]} heading="Inside each stage of the process." />
    <FinalCta />
  </>;
}

/* ABOUT — Georgian practice manifesto, balanced architectural dossier, quote */
export function AboutPage() {
  return <>
    <section className="manifesto"><img src={photo('about-office')} alt="WARMLEIGH Georgian townhouse advisory office" /><div className="container"><p className="manifesto-text">We believe every British home — the terrace, the semi, the stone cottage — deserves <em>measured, honest advice</em> before anyone lifts a floorboard.</p></div></section>
    <section className="section">
      <div className="container practice-grid">
        <div className="practice-copy">
          <div className="eyebrow">The practice</div>
          <h2>An independent British advisory.</h2>
          <p>WARMLEIGH sets out the Warm Homes: Local Grant in plain English, helps householders assemble the right property records and guides them clearly towards their local authority’s assessment pathway.</p>
          <p>We are not a government department and we award no grants. All technical retrofit specifications and works are carried out by qualified assessors and TrustMark-accredited installers appointed through the scheme.</p>
        </div>
        <div className="practice-plates">
          <figure>{P('about-library', 'Bound building-fabric reference volumes and elevations on an oak desk')}<figcaption>Building-fabric research &amp; conservation standards</figcaption></figure>
          <figure>{P('about-craft', 'Traditional clay tile, Welsh slate, brick, wood-fibre insulation and lime plaster')}<figcaption>Respect for traditional British materials</figcaption></figure>
          <figure>{P('about-street', 'Historic English cathedral-city Georgian street in morning light')}<figcaption>Working across English local authority areas</figcaption></figure>
          <figure>{P('about-adviser', 'Senior British building adviser reviewing elevation drawings in a walnut-panelled study')}<figcaption>Clear, unhurried guidance for every household</figcaption></figure>
        </div>
      </div>
    </section>
    <section className="quote-band"><img src={photo('home-kitchen-warm')} alt="Warm traditional English country kitchen" /><blockquote>“Sound advice is quiet, thorough and specific to the building in front of you.”<cite>— The WARMLEIGH standard</cite></blockquote></section>
    <EditorialSections items={[...aboutExpansionSections, ...moreFor('about')]} heading="How the practice works." />
    <FinalCta />
  </>;
}

/* RESOURCES — featured cover story + institutional photo journal */
export function ResourcesPage() {
  const [first, ...rest] = articles;
  const articlePhotos = ['res-1', 'res-2', 'res-roof', 'res-solar', 'res-battery', 'res-heatpump', 'res-retrofit', 'res-efficiency', 'res-grant-qa'];
  return <>
    <section className="journal-cover"><img src={photo('res-0')} alt="Tall Georgian bay window overlooking a misty English walled garden" /><div className="journal-cover-copy"><div className="eyebrow">The WARMLEIGH Journal</div><h1>{first!.title}</h1><p>{first!.summary}</p>{first!.sections.map(([h, t]) => <p key={h}><strong>{h}.</strong> {t}</p>)}</div></section>
    <section className="journal container">{rest.map((a, i) => <article key={a.slug} className={`j-item j-${i % 5}`}>{P(articlePhotos[i % articlePhotos.length]!, a.title)}<div className="card-kicker">{a.category}</div><h2>{a.title}</h2><p>{a.summary}</p><details><summary className="text-link">Read note</summary>{a.sections.map(([h, t]) => <p key={h}><strong>{h}.</strong> {t}</p>)}</details></article>)}</section>
    <EditorialSections items={[...resourcesExpansionSections, ...moreFor('res')]} heading="Further briefings from the practice." />
    <p className="small-note text-center pb-16">Guidance last checked {verified}.</p>
    <FinalCta />
  </>;
}

/* CONTACT — correspondence desk + calm British letter-style enquiry */
export function ContactPage() {
  return <><section className="letter"><div className="letter-photo"><img src={photo('contact-desk')} alt="Georgian correspondence desk with cream stationery and brass desk lamp" /><div className="letter-card"><span>Write to the practice</span><a href="mailto:info@warmleigh.co.uk">info@warmleigh.co.uk</a><small>Personal replies within two working days</small></div></div><div className="letter-form"><div className="eyebrow">Correspondence</div><h1>Dear WARMLEIGH,</h1><p className="lead">Tell us briefly about your property and what you would like to understand. Every enquiry is read personally.</p><EnquiryForm /><div className="letter-thumbs">{P('contact-entrance', 'Georgian townhouse burgundy front door with brass letterbox and stone portico')}{P('contact-study', 'Quiet Georgian reception room with framed architectural prints and sash window')}</div></div></section><EditorialSections items={[...contactExpansionSections, ...moreFor('contact')]} heading="Before you write to us." /><FinalCta /></>;
}
