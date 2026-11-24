import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/lib/warmleigh-content';
import { EligibilityPage } from '@/components/warmleigh/pages';
export const Route=createFileRoute('/eligibility')({head:()=>pageHead('Check Your Eligibility','A preliminary check of the main Warm Homes: Local Grant criteria for your home.'),component:EligibilityPage});
