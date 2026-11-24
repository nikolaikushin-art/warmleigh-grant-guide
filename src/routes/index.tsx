import { createFileRoute } from '@tanstack/react-router';
import { HomePage } from '@/components/warmleigh/home';
import { pageHead } from '@/lib/warmleigh-content';
export const Route=createFileRoute('/')({head:()=>pageHead('Home Energy & Grant Advisory','WARMLEIGH helps households in England understand the Warm Homes: Local Grant and assessment-led home energy improvements.'),component:HomePage});
