import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { allBriefings } from '@/lib/all-briefings';
import { moreSections } from '@/lib/briefings-more';
import { improvementChapters, chaptersFor } from '@/lib/improvement-chapters';
import { improvements } from '@/lib/warmleigh-content';
import { groupEditorialItems } from '@/components/warmleigh/editorial';

describe('briefing library', () => {
  it('contains 150 standalone briefings with unique image assignments', () => {
    expect(allBriefings).toHaveLength(150);
    expect(new Set(allBriefings.map((briefing) => briefing.id)).size).toBe(150);
    expect(new Set(allBriefings.map((briefing) => briefing.img)).size).toBe(150);
  });

  it('adds 50 individually illustrated chapters across all thirteen improvement guides', () => {
    expect(improvementChapters).toHaveLength(50);
    for (const measure of improvements) {
      expect(chaptersFor(measure.slug).length).toBeGreaterThanOrEqual(3);
    }
    for (const chapter of improvementChapters) {
      expect(chapter.summary.length).toBeGreaterThan(80);
      expect(chapter.detail.length).toBeGreaterThan(100);
      expect(existsSync(resolve(process.cwd(), `src/assets/editorial/${chapter.img}.jpg.asset.json`))).toBe(true);
    }
  });

  it('uses complete editorial groups without empty columns', () => {
    expect(groupEditorialItems(improvementChapters.slice(0, 3)).map(group => [group.style, group.entries.length])).toEqual([['feature', 1], ['pair', 2]]);
    expect(groupEditorialItems(improvementChapters.slice(0, 4)).map(group => [group.style, group.entries.length])).toEqual([['feature', 1], ['triptych', 3]]);
    expect(groupEditorialItems(improvementChapters.slice(0, 2)).map(group => [group.style, group.entries.length])).toEqual([['pair', 2]]);
  });

  it('provides a dedicated uploaded photograph for every one of the 50 latest briefings', () => {
    expect(moreSections).toHaveLength(50);
    for (const briefing of moreSections) {
      expect(briefing.img).toMatch(/^br-\d{2}$/);
      expect(existsSync(resolve(process.cwd(), `src/assets/editorial/${briefing.img}.jpg.asset.json`))).toBe(true);
    }
  });
});
