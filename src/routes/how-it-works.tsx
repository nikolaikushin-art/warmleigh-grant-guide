import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/lib/warmleigh-content';
import { HowPage } from '@/components/warmleigh/pages';
export const Route=createFileRoute('/how-it-works')({head:()=>pageHead('How It Works','From first enquiry to completed installation: the five stages of the Warm Homes: Local Grant journey.'),component:HowPage});
