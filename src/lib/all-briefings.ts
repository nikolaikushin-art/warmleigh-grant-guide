import type { EditorialSectionItem } from './grants-ledger';
import { homeExpansionSections, grantExpansionSections } from './grants-ledger';
import { improvementsExpansionSections, howExpansionSections, eligibilityExpansionSections, aboutExpansionSections, resourcesExpansionSections, contactExpansionSections } from './editorial-sections';
import { moreFor } from './briefings-more';
import { improvementChapters } from './improvement-chapters';
export const briefingGroups: { title: string; items: EditorialSectionItem[] }[] = [
  { title: 'The British home', items: [...homeExpansionSections, ...moreFor('home')] },
  { title: 'Grants & payments', items: [...grantExpansionSections, ...moreFor('grant')] },
  { title: 'Home improvements', items: [...improvementsExpansionSections, ...moreFor('imp'), ...improvementChapters] },
  { title: 'The process', items: [...howExpansionSections, ...moreFor('how')] },
  { title: 'Eligibility', items: [...eligibilityExpansionSections, ...moreFor('elig')] },
  { title: 'The practice', items: [...aboutExpansionSections, ...moreFor('about')] },
  { title: 'Guidance notes', items: [...resourcesExpansionSections, ...moreFor('res')] },
  { title: 'Correspondence', items: [...contactExpansionSections, ...moreFor('contact')] },
];
export const allBriefings = briefingGroups.flatMap(g => g.items.map(item => ({ ...item, group: g.title })));
export const findBriefing = (id: string) => allBriefings.find(b => b.id === id);
