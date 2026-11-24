import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/lib/warmleigh-content';
import { GrantPage } from '@/components/warmleigh/pages';
export const Route=createFileRoute('/the-grant')({head:()=>pageHead('The Warm Homes: Local Grant','A clear guide to the Warm Homes: Local Grant, its criteria and how local authorities deliver it.'),component:GrantPage});
