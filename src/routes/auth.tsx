import { createFileRoute, Link } from '@tanstack/react-router';
import { pageHead, improvements, articles, stages } from '@/lib/warmleigh-content';
import { PageHeading, Faqs, Sources, AdvisorySidebar } from '@/components/warmleigh/shared';
import { EnquiryForm } from '@/components/warmleigh/enquiry-form';
import { EligibilityChecker } from '@/components/warmleigh/eligibility-checker';
import { FinalCta } from '@/components/warmleigh/site-shell';
void improvements;void articles;void stages;void Faqs;void Sources;void AdvisorySidebar;void EnquiryForm;void EligibilityChecker;void FinalCta;void Link;
export const Route=createFileRoute('/auth')({head:()=>pageHead('Staff Access','Staff sign-in for the WARMLEIGH team.'),component:()=><section className="section"><div className="auth-panel"><h1>Staff access</h1><p className="small-note">The staff area is being prepared. Please contact info@warmleigh.co.uk.</p></div></section>});
