import { createFileRoute, Link } from '@tanstack/react-router';
import { pageHead, improvements, articles, stages } from '@/lib/warmleigh-content';
import { PageHeading, Faqs, Sources, AdvisorySidebar } from '@/components/warmleigh/shared';
import { EnquiryForm } from '@/components/warmleigh/enquiry-form';
import { EligibilityChecker } from '@/components/warmleigh/eligibility-checker';
import { FinalCta } from '@/components/warmleigh/site-shell';
void improvements;void articles;void stages;void Faqs;void Sources;void AdvisorySidebar;void EnquiryForm;void EligibilityChecker;void FinalCta;void Link;
export const Route=createFileRoute('/resources')({head:()=>pageHead('Resources & Guidance','Guides on the Warm Homes: Local Grant, EPC ratings, insulation, solar and heat pumps.'),component:()=><><PageHeading eyebrow="Resources" title="Guidance, carefully explained." description="Plain-English guides to the programme and to improving your home."/><section className="section"><div className="container resource-grid">{articles.map(a=><article key={a.slug} className="resource-card"><div className="card-kicker">{a.category}</div><h3>{a.title}</h3><p>{a.summary}</p>{a.sections.map(([h,t])=><details key={h}><summary className="small-note">{h}</summary><p>{t}</p></details>)}</article>)}</div></section></>});
