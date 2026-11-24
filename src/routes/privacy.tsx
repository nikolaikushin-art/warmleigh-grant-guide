import { createFileRoute, Link } from '@tanstack/react-router';
import { pageHead, improvements, articles, stages } from '@/lib/warmleigh-content';
import { PageHeading, Faqs, Sources, AdvisorySidebar } from '@/components/warmleigh/shared';
import { EnquiryForm } from '@/components/warmleigh/enquiry-form';
import { EligibilityChecker } from '@/components/warmleigh/eligibility-checker';
import { FinalCta } from '@/components/warmleigh/site-shell';
void improvements;void articles;void stages;void Faqs;void Sources;void AdvisorySidebar;void EnquiryForm;void EligibilityChecker;void FinalCta;void Link;
export const Route=createFileRoute('/privacy')({head:()=>pageHead('Privacy Notice','How WARMLEIGH collects and uses personal information from enquiries.'),component:()=><><PageHeading eyebrow="Legal" title="Privacy notice." description="How we handle the information you share with us."/><section className="section"><div className="container prose"><p>We use the details you submit only to respond to your enquiry and provide guidance. We do not sell your data. To request access or deletion, email info@warmleigh.co.uk.</p></div></section></>});
