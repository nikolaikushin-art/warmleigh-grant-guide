import { createFileRoute, Link } from '@tanstack/react-router';
import { pageHead, improvements, articles, stages } from '@/lib/warmleigh-content';
import { PageHeading, Faqs, Sources, AdvisorySidebar } from '@/components/warmleigh/shared';
import { EnquiryForm } from '@/components/warmleigh/enquiry-form';
import { EligibilityChecker } from '@/components/warmleigh/eligibility-checker';
import { FinalCta } from '@/components/warmleigh/site-shell';
void improvements;void articles;void stages;void Faqs;void Sources;void AdvisorySidebar;void EnquiryForm;void EligibilityChecker;void FinalCta;void Link;
export const Route=createFileRoute('/contact')({head:()=>pageHead('Contact & Partnerships','Start an enquiry with WARMLEIGH or email info@warmleigh.co.uk.'),component:()=><><PageHeading eyebrow="Contact" title="Let us talk about your home." description="Send an enquiry and a member of the team will reply. Or email info@warmleigh.co.uk."/><section className="section"><div className="container"><EnquiryForm/></div></section></>});
