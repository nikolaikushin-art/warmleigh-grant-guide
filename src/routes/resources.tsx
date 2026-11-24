import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/lib/warmleigh-content';
import { ResourcesPage } from '@/components/warmleigh/pages';
export const Route=createFileRoute('/resources')({head:()=>pageHead('Resources & Guidance','Guides on the Warm Homes: Local Grant, EPC ratings, insulation, solar and heat pumps.'),component:ResourcesPage});
