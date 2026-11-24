import { createFileRoute, Link } from '@tanstack/react-router';
import { pageHead, improvements, articles, stages } from '@/lib/warmleigh-content';
import { PageHeading, Faqs, Sources, AdvisorySidebar } from '@/components/warmleigh/shared';
import { EnquiryForm } from '@/components/warmleigh/enquiry-form';
import { EligibilityChecker } from '@/components/warmleigh/eligibility-checker';
import { FinalCta } from '@/components/warmleigh/site-shell';
void improvements;void articles;void stages;void Faqs;void Sources;void AdvisorySidebar;void EnquiryForm;void EligibilityChecker;void FinalCta;void Link;
export const Route=createFileRoute('/home-improvements/$slug')({head:({params})=>{const i=improvements.find(x=>x.slug===params.slug);return pageHead(i?.title??'Home Improvement',i?.intro??'Assessment-led home improvement guidance.')},component:Page});
function Page(){const {slug}=Route.useParams();const i=improvements.find(x=>x.slug===slug);if(!i)return <PageHeading eyebrow="Not found" title="Guide not found." description="Please choose another improvement."/>;return <><PageHeading eyebrow={i.category} title={i.title} description={i.intro}/><section className="section"><div className="container content-layout"><div className="prose">{([['What it involves',i.involves],['Performance',i.performance],['Is it suitable?',i.suitable],['Assessment',i.assessment],['Installation',i.installation]] as const).map(([h,t])=><div key={h}><h2>{h}</h2><p>{t}</p></div>)}</div><AdvisorySidebar/></div></section><FinalCta/></>}
