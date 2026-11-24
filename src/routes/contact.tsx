import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/lib/warmleigh-content';
import { ContactPage } from '@/components/warmleigh/pages';
export const Route=createFileRoute('/contact')({head:()=>pageHead('Contact & Partnerships','Start an enquiry with WARMLEIGH or email info@warmleigh.co.uk.'),component:ContactPage});
