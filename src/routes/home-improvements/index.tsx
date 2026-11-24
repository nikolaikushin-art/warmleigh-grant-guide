import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/lib/warmleigh-content';
import { ImprovementsIndex } from '@/components/warmleigh/pages';
export const Route=createFileRoute('/home-improvements/')({head:()=>pageHead('Home Improvements','Assessment-led insulation, solar, battery and heating improvements for British homes.'),component:ImprovementsIndex});
