import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { improvements, articles, stages, verified } from '@/lib/warmleigh-content';
import { photo } from '@/lib/gallery';
import { Faqs, Sources } from './shared';
import { EnquiryForm } from './enquiry-form';
import { EligibilityChecker } from './eligibility-checker';
import { FinalCta } from './site-shell';

const P = (n: string, alt: string, cls = '') => <img src={photo(n)} alt={alt} loading="lazy" className={cls} />;

/* THE GRANT — full-bleed cinematic hero + sticky photo chapters */
export function GrantPage() {
  const chapters = [
    ['grant-0', 'Who it is for', 'Privately owned homes in England, normally rated EPC D to G, where gross household income is £36,000 or less — or where another published route applies, such as an eligible postcode or a means-tested benefit.'],
    ['grant-1', 'What the funding means', 'The July 2026 guidance sets two project-average cost caps of £16,600: one for energy-performance measures, one for low-carbon heating. They are averages across a council’s projects — never a personal entitlement or a cash payment.'],
    ['grant-2', 'Who decides', 'Participating local authorities and their appointed delivery partners assess each home, confirm eligibility and approve the package of work. WARMLEIGH is independent and awards nothing.'],
    ['grant-4', 'Until 31 March 2028', 'Local budgets vary and some councils may pause or run waiting lists before the delivery window closes. Early, well-prepared enquiries help.'],
  ] as [string, string, string][];
  return <>
    <section className="cine-hero"><img src={photo('grant-4')} alt="An English market town high street" /><div className="container cine-copy"><div className="eyebrow">The programme</div><h1>The Warm Homes:<br /><em>Local Grant.</em></h1><p>Government funding for assessed improvements in eligible homes across England.</p></div><div className="cine-figures"><div><strong>£16,600</strong><span>Energy-performance average</span></div><div><strong>£16,600</strong><span>Low-carbon heating average</span></div><div><strong>£36,000</strong><span>Usual income threshold</span></div></div></section>
    <section className="chapters container">{chapters.map(([img, h, t], i) => <article className="chapter" key={h}><div className="chapter-img">{P(img, h)}</div><div className="chapter-copy"><span className="chapter-no">Chapter {['I', 'II', 'III', 'IV'][i]}</span><h2>{h}</h2><p>{t}</p></div></article>)}</section>
    <section className="grant-strip">{['grant-3', 'grant-5', 'home-1', 'home-4'].map(n => P(n, 'British home and paperwork detail'))}</section>
    <section className="section"><div className="container narrow"><h2>Questions households ask.</h2><Faqs /><Sources /></div></section>
    <FinalCta />
  </>;
}

/* HOME IMPROVEMENTS INDEX — magazine contents with alternating feature rows */
export function ImprovementsIndex() {
  return <>
    <section className="mag-hero"><div className="mag-hero-copy container"><div className="eyebrow">The contents</div><h1>Thirteen ways to a warmer home.</h1><p>Each improvement begins with the building itself: its walls, roof, floors and the way you live in it.</p></div><div className="mag-hero-row">{['improve-0', 'improve-1', 'improve-2', 'improve-3'].map(n => P(n, 'Materials and drawings for a British home retrofit'))}</div></section>
    <section className="mag-list container">{improvements.map((i, idx) => <Link key={i.slug} to="/home-improvements/$slug" params={{ slug: i.slug }} className={`mag-row ${idx % 2 ? 'flip' : ''}`}><div className="mag-row-img">{P(`imp-${i.slug}-0`, i.title)}</div><div className="mag-row-copy"><span className="mag-no">{String(idx + 1).padStart(2, '0')}</span><div className="card-kicker">{i.category}</div><h2>{i.title}</h2><p>{i.intro}</p><span className="text-link">Read the guide <ArrowRight size={14} /></span></div></Link>)}</section>
    <FinalCta />
  </>;
}

/* IMPROVEMENT DETAIL — immersive hero, floating inset photos, closing diptych */
export function ImprovementDetail({ slug }: { slug: string }) {
  const i = improvements.find(x => x.slug === slug);
  if (!i) return <section className="section"><div className="container"><h1>Guide not found.</h1><Link to="/home-improvements" className="text-link">All improvements</Link></div></section>;
  const idx = improvements.indexOf(i); const next = improvements[(idx + 1) % improvements.length]!;
  const parts = [['What it involves', i.involves], ['How it performs', i.performance], ['Is it right for your home?', i.suitable], ['The assessment', i.assessment], ['Installation', i.installation]] as const;
  return <>
    <section className="detail-hero"><img src={photo(`imp-${i.slug}-0`)} alt={i.title} /><div className="container detail-hero-copy"><Link to="/home-improvements" className="crumb">Home improvements / {i.category}</Link><h1>{i.title}</h1><p>{i.intro}</p></div></section>
    <section className="detail-body container">{parts.map(([h, t], n) => <div className="detail-part" key={h}>{n === 1 && <figure className="inset right">{P(`imp-${i.slug}-1`, `${i.title} detail`)}</figure>}{n === 3 && <figure className="inset left">{P(`imp-${i.slug}-2`, `${i.title} in a British home`)}</figure>}<h2>{h}</h2><p>{t}</p></div>)}<div className="notice">Funded measures depend on assessment, scheme rules and your local authority’s budget.</div><Button asChild size="lg"><Link to="/eligibility">Check Your Eligibility <ArrowRight /></Link></Button></section>
    <Link to="/home-improvements/$slug" params={{ slug: next.slug }} className="next-guide"><img src={photo(`imp-${next.slug}-0`)} alt={next.title} /><div><span>Next guide</span><h2>{next.title} <ArrowRight /></h2></div></Link>
  </>;
}

/* ELIGIBILITY — split screen: checker + sticky photo stack */
export function EligibilityPage() {
  return <section className="split-screen"><div className="split-form"><div className="eyebrow">Preliminary check</div><h1>Could your home qualify?</h1><p className="lead">A few questions about your home and household. Guidance only — your council makes the decision.</p><EligibilityChecker /></div><div className="split-photos">{['elig-1', 'elig-3', 'elig-0', 'elig-2'].map(n => P(n, 'A British front door and street detail'))}</div></section>;
}

/* HOW IT WORKS — vertical photographic timeline */
export function HowPage() {
  return <>
    <section className="how-hero"><div className="container"><div className="eyebrow">The journey</div><h1>From first conversation<br />to a warmer winter.</h1></div>{P('how-5', 'A finished warm living room in the evening', 'how-hero-img')}</section>
    <section className="timeline container">{stages.map((s, i) => <div className={`tl-step ${i % 2 ? 'flip' : ''}`} key={s.title}><div className="tl-img">{P(`how-${i}`, s.title)}</div><div className="tl-dot">{i + 1}</div><div className="tl-copy"><span className="process-owner">{s.owner}</span><h2>{s.title}</h2><p>{s.text}</p></div></div>)}</section>
    <FinalCta />
  </>;
}

/* ABOUT — manifesto over photo, mosaic, quote */
export function AboutPage() {
  return <>
    <section className="manifesto"><img src={photo('about-0')} alt="A converted Georgian townhouse office" /><div className="container"><p className="manifesto-text">We believe every British home — the terrace, the semi, the stone cottage — deserves <em>honest advice</em> before anyone lifts a floorboard.</p></div></section>
    <section className="mosaic container"><div className="m-a">{P('about-1', 'Desk with notebook and house plans')}</div><div className="m-b"><div className="eyebrow">Who we are</div><h2>An independent advisory practice.</h2><p>WARMLEIGH explains the Warm Homes: Local Grant in plain English, helps you gather the right information and guides you towards your local authority’s process.</p><p>We are not a government body. We do not award grants. Technical decisions rest with qualified assessors and accredited installers.</p></div><div className="m-c">{P('about-4', 'A consultation at a kitchen table')}</div><div className="m-d">{P('about-2', 'Building conservation books')}</div><div className="m-e">{P('about-3', 'View from a sash window')}</div><div className="m-f">{P('about-7', 'Autumn trees on a London square')}</div></section>
    <section className="quote-band"><img src={photo('about-6')} alt="A quiet reading room" /><blockquote>“Good advice is quiet, careful and specific to the house in front of you.”<cite>— The WARMLEIGH approach</cite></blockquote></section>
    <FinalCta />
  </>;
}

/* RESOURCES — featured cover story + photo journal */
export function ResourcesPage() {
  const [first, ...rest] = articles;
  return <>
    <section className="journal-cover"><img src={photo('res-0')} alt="Tea and a newspaper on a windowsill" /><div className="journal-cover-copy"><div className="eyebrow">The WARMLEIGH Journal</div><h1>{first!.title}</h1><p>{first!.summary}</p>{first!.sections.map(([h, t]) => <p key={h}><strong>{h}.</strong> {t}</p>)}</div></section>
    <section className="journal container">{rest.map((a, i) => <article key={a.slug} className={`j-item j-${i % 5}`}>{P(`res-${i + 1}`, a.title)}<div className="card-kicker">{a.category}</div><h2>{a.title}</h2><p>{a.summary}</p><details><summary className="text-link">Read</summary>{a.sections.map(([h, t]) => <p key={h}><strong>{h}.</strong> {t}</p>)}</details></article>)}</section>
    <p className="small-note text-center pb-16">Guidance last checked {verified}.</p>
  </>;
}

/* CONTACT — full-height photo + letter-style form */
export function ContactPage() {
  return <section className="letter"><div className="letter-photo"><img src={photo('contact-0')} alt="A brass letterbox on a navy front door" /><div className="letter-card"><span>Write to us</span><a href="mailto:info@warmleigh.co.uk">info@warmleigh.co.uk</a><small>Replies within two working days</small></div></div><div className="letter-form"><div className="eyebrow">Contact</div><h1>Dear WARMLEIGH,</h1><p className="lead">Tell us about your home. We read every enquiry personally.</p><EnquiryForm /><div className="letter-thumbs">{P('contact-1', 'Telephone and notepad')}{P('contact-2', 'Writing desk by a rainy window')}</div></div></section>;
}
