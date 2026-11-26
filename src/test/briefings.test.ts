import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { allBriefings } from '@/lib/all-briefings';
import { moreSections } from '@/lib/briefings-more';

describe('briefing library', () => {
  it('contains 100 standalone briefings with unique image assignments', () => {
    expect(allBriefings).toHaveLength(100);
    expect(new Set(allBriefings.map((briefing) => briefing.id)).size).toBe(100);
    expect(new Set(allBriefings.map((briefing) => briefing.img)).size).toBe(100);
  });

  it('provides a dedicated uploaded photograph for every one of the 50 latest briefings', () => {
    expect(moreSections).toHaveLength(50);
    for (const briefing of moreSections) {
      expect(briefing.img).toMatch(/^br-\d{2}$/);
      expect(existsSync(resolve(process.cwd(), `src/assets/editorial/${briefing.img}.jpg.asset.json`))).toBe(true);
    }
  });
});
