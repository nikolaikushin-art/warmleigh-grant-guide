import { createFileRoute, Link } from '@tanstack/react-router';
import { pageHead, improvements, articles, stages } from '@/lib/warmleigh-content';
import { PageHeading, Faqs, Sources, AdvisorySidebar } from '@/components/warmleigh/shared';
import { EnquiryForm } from '@/components/warmleigh/enquiry-form';
import { EligibilityChecker } from '@/components/warmleigh/eligibility-checker';
import { FinalCta } from '@/components/warmleigh/site-shell';
void improvements;void articles;void stages;void Faqs;void Sources;void AdvisorySidebar;void EnquiryForm;void EligibilityChecker;void FinalCta;void Link;
export const Route=createFileRoute('/how-it-works')({head:()=>pageHead('How It Works','From first enquiry to completed installation: the five stages of the Warm Homes: Local Grant journey.'),component:()=><><PageHeading eyebrow="The journey" title="A straightforward way forward." description="Who does what, at every stage."/><section className="section"><div className="container process-grid">{stages.map((s,i)=><div className="process-item" key={s.title}><span className="process-number">0{i+1}</span><h3>{s.title}</h3><p>{s.text}</p><span className="process-owner">{s.owner}</span></div>)}</div></section><FinalCta/></>});
