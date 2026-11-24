import { createFileRoute } from '@tanstack/react-router';
import { pageHead, improvements } from '@/lib/warmleigh-content';
import { ImprovementDetail } from '@/components/warmleigh/pages';
export const Route=createFileRoute('/home-improvements/$slug')({head:({params})=>{const i=improvements.find(x=>x.slug===params.slug);return pageHead(i?.title??'Home Improvement',i?.intro??'Assessment-led home improvement guidance.')},component:Page});
function Page(){const {slug}=Route.useParams();return <ImprovementDetail slug={slug}/>}
