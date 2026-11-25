import { Link } from '@tanstack/react-router';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import home from '@/assets/home.asset.json';
import victorian from '@/assets/victorian.asset.json';
import semi from '@/assets/semi.asset.json';
import { photo } from '@/lib/gallery';
import { FinalCta } from './site-shell';
import { EditorialSections, GrantComparison } from './editorial';
import { homeExpansionSections } from '@/lib/grants-ledger';
import { moreFor } from '@/lib/briefings-more';

const coreMeasures = [
  { slug: 'loft-insulation', title: 'Building Fabric & Insulation', kicker: 'Roofs, walls & floors', text: 'Retain warmth properly with breathable insulation specified for traditional British masonry, lofts and suspended timber floors.', image: photo('home-measure-fabric'), alt: 'Breathable mineral-wool and wood-fibre loft insulation laid between aged English oak joists' },
  { slug: 'solar-panels', title: 'Solar & Battery Storage', kicker: 'Domestic generation', text: 'Consider discreet, slate-integrated solar PV and home battery storage as part of a balanced, long-term energy plan.', image: photo('home-measure-solar'), alt: 'Traditional English stone and slate house with flush matte-black in-roof solar panels' },
  { slug: 'heat-pumps', title: 'Heating & Heat Pumps', kicker: 'Low-carbon warmth', text: 'Understand air-source heat pumps, radiator sizing and heating controls matched to how your house holds heat.', image: photo('home-measure-heating'), alt: 'Discreet matte-charcoal air-source heat pump on York stone beside an English brick garden wall' },
];

const housingPlates = [
  { src: photo('home-georgian-bath'), title: 'Georgian Townhouses', place: 'Bath & Somerset', note: 'Solid Bath stone, lime plaster and conservation-led internal measures.' },
  { src: victorian.url, title: 'Victorian Terraces', place: 'London & the Shires', note: 'Solid brickwork, suspended timber floors and rear flat-roof extensions.' },
  { src: semi.url, title: 'Inter-War Semi-Detached', place: 'Surrey & the Home Counties', note: 'Cavity walls, pitched roofs and well-proportioned south-facing roof planes.' },
  { src: photo('home-yorkshire-terrace'), title: 'Northern Stone Terraces', place: 'Yorkshire & Lancashire', note: 'Thick rubble-stone walls requiring vapour-open fabric upgrades.' },
  { src: photo('home-mews-london'), title: 'Period Mews & Cottages', place: 'Kensington & Market Towns', note: 'Compact roof voids, careful ventilation and bespoke radiator balancing.' },
  { src: photo('home-farmhouse-borders'), title: 'Rural Stone Farmhouses', place: 'Northumberland & the Borders', note: 'Off-gas heating transitions, air-source heat pumps and whole-house fabric.' },
];

const advisorySequence = [
  { stage: 'Stage I', owner: 'WARMLEIGH', title: 'Preliminary Review', text: 'We review your property’s construction, EPC record and household circumstances against published Warm Homes: Local Grant criteria, setting out plainly what needs confirming.', image: photo('home-stage-review'), alt: 'Home energy advisory consultation with property plans at an English oak table' },
  { stage: 'Stage II', owner: 'Local authority / partner', title: 'Qualified Retrofit Survey', text: 'Your participating local authority or appointed delivery partner arranges a technical PAS 2035 assessment to inspect building fabric, ventilation, heat loss and scheme eligibility.', image: photo('home-stage-survey'), alt: 'Accredited retrofit assessor measuring a Victorian timber sash window reveal with a laser measure' },
  { stage: 'Stage III', owner: 'Accredited installers', title: 'Installation & Handover', text: 'TrustMark and MCS-accredited installers carry out the approved schedule of works with formal commissioning, compliance checks and clear operating guidance.', image: photo('home-sitting-fire'), alt: 'Warm Georgian sitting room with cast-iron radiator beneath a sash window in soft winter light' },
];

export function HomePage() {
  return <>
    <section className="hero">
      <img src={home.url} alt="Traditional English brick home with sash windows and a mature garden" className="hero-photo" fetchPriority="high" />
      <div className="container hero-content fade-in">
        <div className="eyebrow">Specialist home energy &amp; grant advice</div>
        <h1>A Warmer Home<br />Starts Here.</h1>
        <p>Discover how government-supported home improvement funding could help improve your property’s energy performance, reduce heat loss and make everyday living markedly more comfortable.</p>
        <div className="hero-actions">
          <Button size="lg" asChild><Link to="/eligibility">Check Your Eligibility <ArrowRight /></Link></Button>
          <Button size="lg" variant="hero" asChild><Link to="/the-grant">Explore the Grant <ArrowRight /></Link></Button>
        </div>
        <div className="hero-footnote"><ShieldCheck size={13} /> Independent British advisory. No guaranteed grant approval.</div>
      </div>
    </section>

    <section className="grant-ribbon">
      <div className="container ribbon-inner">
        <div className="ribbon-title">The Warm Homes: Local Grant<br /><span className="small-note">Government-supported improvements. Locally delivered in England.</span></div>
        <div className="ribbon-stat"><strong>£36,000</strong><span>Usual gross household income threshold</span></div>
        <div className="ribbon-stat"><strong>EPC D–G</strong><span>Eligible energy performance ratings</span></div>
        <div className="ribbon-stat"><strong>England</strong><span>For qualifying privately owned homes</span></div>
      </div>
    </section>

    <section className="section">
      <div className="container section-intro">
        <div>
          <div className="eyebrow">Welcome to WARMLEIGH</div>
          <h2>Good advice.<br />Better homes.</h2>
        </div>
        <div className="intro-text">
          <p>Your home ought to be quiet, dry and effortlessly warm through an English winter. Understanding how to improve its fabric — and what public support may be available — should be equally straightforward.</p>
          <p>WARMLEIGH is an independent home energy and grant advisory practice. We guide households through the Warm Homes: Local Grant, set out suitable building improvements in plain English and prepare clear enquiries for participating local authorities.</p>
          <Link to="/about" className="text-link">About the practice <ArrowRight size={15} /></Link>
        </div>
      </div>
    </section>

    <section className="section section-muted">
      <div className="container">
        <div className="section-top">
          <div>
            <div className="eyebrow">A more comfortable home</div>
            <h2>Improvements that matter.</h2>
          </div>
          <Link to="/home-improvements" className="text-link">View all thirteen guides <ArrowRight size={15} /></Link>
        </div>
        <div className="improvement-grid">
          {coreMeasures.map((item) => (
            <Link className="improvement-card" key={item.slug} to="/home-improvements/$slug" params={{ slug: item.slug }}>
              <div className="image"><img src={item.image} alt={item.alt} loading="lazy" /></div>
              <div className="card-content">
                <div className="card-kicker">{item.kicker}</div>
                <div className="card-title-row"><h3>{item.title}</h3><ArrowRight size={18} /></div>
                <p>{item.text}</p>
                <span className="text-link">Read the guide <ArrowRight size={13} /></span>
              </div>
            </Link>
          ))}
        </div>
        <p className="small-note text-center mt-7 mb-0">All measures remain subject to a qualified property assessment, scheme rules and local authority funding availability.</p>
      </div>
    </section>

    <section className="grant-ledger">
      <div className="container grant-ledger-grid">
        <div className="grant-ledger-copy">
          <div className="eyebrow">The Warm Homes: Local Grant</div>
          <h2>Public funding, set out plainly.</h2>
          <p>Administered by participating local authorities across England, the Warm Homes: Local Grant funds assessed energy-performance and low-carbon heating works for qualifying privately owned homes. WARMLEIGH provides independent guidance ahead of formal council assessment.</p>
          <dl className="ledger-rows">
            <div><dt>Energy-performance allocation</dt><dd><strong>£16,600</strong><span>Project-average cost cap across a council’s programme</span></dd></div>
            <div><dt>Low-carbon heating allocation</dt><dd><strong>£16,600</strong><span>Project-average cost cap for qualifying heat systems</span></dd></div>
            <div><dt>Published delivery window</dt><dd><strong>31 March 2028</strong><span>Subject to local authority budgets and waiting lists</span></dd></div>
          </dl>
          <p className="small-note">Figures reflect July 2026 GOV.UK guidance. Allocations are programme averages, never a personal entitlement or cash payment.</p>
          <Link to="/the-grant" className="text-link mt-4">Read the full grant briefing <ArrowRight size={15} /></Link>
        </div>
        <div className="grant-ledger-media">
          <figure className="ledger-plate-main"><img src={photo('home-ledger-survey')} alt="Chartered building surveyor holding a thermal imaging tablet outside an Edwardian red-brick English house" loading="lazy" /><figcaption>Technical retrofit survey &amp; thermal inspection</figcaption></figure>
          <figure className="ledger-plate-sub"><img src={photo('home-ledger-dossier')} alt="Cream linen property retrofit dossier, house elevation drawings and brass scale ruler on a walnut desk" loading="lazy" /><figcaption>Structured council submission &amp; fabric record</figcaption></figure>
        </div>
      </div>
    </section>

    <section className="housing-plates">
      <div className="container">
        <div className="section-top">
          <div>
            <div className="eyebrow">Built for British housing stock</div>
            <h2>Every period house has its own fabric.<br /><em>So should its improvements.</em></h2>
          </div>
          <Link to="/home-improvements" className="text-link">Explore by building measure <ArrowRight size={15} /></Link>
        </div>
        <div className="plates-grid">
          {housingPlates.map((p, idx) => (
            <figure className="plate-card" key={p.title}>
              <div className="plate-img"><img src={p.src} alt={`${p.title} in ${p.place}`} loading="lazy" /></div>
              <figcaption>
                <div className="plate-meta"><span>Plate {String(idx + 1).padStart(2, '0')}</span><span>{p.place}</span></div>
                <h3>{p.title}</h3>
                <p>{p.note}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>

    <section className="advisory-triptych">
      <div className="container">
        <div className="section-top">
          <div>
            <div className="eyebrow">How the practice works</div>
            <h2>Measured conduct from enquiry to handover.</h2>
          </div>
          <Link to="/how-it-works" className="text-link">Read the full five-stage pathway <ArrowRight size={15} /></Link>
        </div>
        <p className="triptych-lead">We keep the boundary clear throughout: WARMLEIGH advises and prepares; your local authority and accredited TrustMark installers assess, approve and carry out the work.</p>
        <div className="triptych-grid">
          {advisorySequence.map((item) => (
            <article className="triptych-plate" key={item.stage}>
              <div className="triptych-img"><img src={item.image} alt={item.alt} loading="lazy" /></div>
              <div className="triptych-body">
                <div className="triptych-head"><span>{item.stage}</span><span>{item.owner}</span></div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <GrantComparison />
    <EditorialSections items={[...homeExpansionSections, ...moreFor('home')]} heading="The British home, properly considered." />
    <FinalCta />
  </>;
}
