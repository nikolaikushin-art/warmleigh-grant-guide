import { createFileRoute, Link } from '@tanstack/react-router';
import { pageHead, improvements, articles, stages } from '@/lib/warmleigh-content';
import { PageHeading, Faqs, Sources, AdvisorySidebar } from '@/components/warmleigh/shared';
import { EnquiryForm } from '@/components/warmleigh/enquiry-form';
import { EligibilityChecker } from '@/components/warmleigh/eligibility-checker';
import { FinalCta } from '@/components/warmleigh/site-shell';
void improvements;void articles;void stages;void Faqs;void Sources;void AdvisorySidebar;void EnquiryForm;void EligibilityChecker;void FinalCta;void Link;
export const Route=createFileRoute('/about')({head:()=>pageHead('About WARMLEIGH','WARMLEIGH is an independent home energy and grant advisory business supporting households across England.'),component:()=><><PageHeading eyebrow="About us" title="Good advice. Better homes." description="An independent advisory business helping households understand home energy improvements and the support available."/><section className="section"><div className="container content-layout"><div className="prose"><h2>What we do</h2><p>We explain the Warm Homes: Local Grant in plain English, help you gather the right information and guide you towards your local authority process.</p><h2>What we do not do</h2><p>We are not a government body. We do not award grants, and technical decisions rest with qualified assessors and accredited installers.</p></div><AdvisorySidebar/></div></section><FinalCta/></>});
