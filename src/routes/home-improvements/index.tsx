import { createFileRoute, Link } from '@tanstack/react-router';
import { pageHead, improvements, articles, stages } from '@/lib/warmleigh-content';
import { PageHeading, Faqs, Sources, AdvisorySidebar } from '@/components/warmleigh/shared';
import { EnquiryForm } from '@/components/warmleigh/enquiry-form';
import { EligibilityChecker } from '@/components/warmleigh/eligibility-checker';
import { FinalCta } from '@/components/warmleigh/site-shell';
void improvements;void articles;void stages;void Faqs;void Sources;void AdvisorySidebar;void EnquiryForm;void EligibilityChecker;void FinalCta;void Link;
export const Route=createFileRoute('/home-improvements/')({head:()=>pageHead('Home Improvements','Assessment-led insulation, solar, battery and heating improvements for British homes.'),component:()=><><PageHeading eyebrow="Home improvements" title="Considered improvements for every kind of home." description="Explore the measures the programme may support, always subject to assessment."/><section className="section"><div className="container resource-grid">{improvements.map(i=><Link key={i.slug} to="/home-improvements/$slug" params={{slug:i.slug}} className="resource-card"><div className="card-kicker">{i.category}</div><h3>{i.title}</h3><p>{i.intro}</p><span className="text-link">Read the guide</span></Link>)}</div></section><FinalCta/></>});
