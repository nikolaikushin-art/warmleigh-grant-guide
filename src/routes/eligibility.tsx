import { createFileRoute, Link } from '@tanstack/react-router';
import { pageHead, improvements, articles, stages } from '@/lib/warmleigh-content';
import { PageHeading, Faqs, Sources, AdvisorySidebar } from '@/components/warmleigh/shared';
import { EnquiryForm } from '@/components/warmleigh/enquiry-form';
import { EligibilityChecker } from '@/components/warmleigh/eligibility-checker';
import { FinalCta } from '@/components/warmleigh/site-shell';
void improvements;void articles;void stages;void Faqs;void Sources;void AdvisorySidebar;void EnquiryForm;void EligibilityChecker;void FinalCta;void Link;
export const Route=createFileRoute('/eligibility')({head:()=>pageHead('Check Your Eligibility','A preliminary check of the main Warm Homes: Local Grant criteria for your home.'),component:()=><><PageHeading eyebrow="Preliminary check" title="Check your eligibility." description="A few questions about your home and household. This is guidance only, not an approval."/><section className="section"><div className="container"><EligibilityChecker/></div></section></>});
