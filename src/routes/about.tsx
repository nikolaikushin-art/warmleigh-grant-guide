import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/lib/warmleigh-content';
import { AboutPage } from '@/components/warmleigh/pages';
export const Route=createFileRoute('/about')({head:()=>pageHead('About WARMLEIGH','WARMLEIGH is an independent home energy and grant advisory business supporting households across England.'),component:AboutPage});
