import home from '@/assets/home.asset.json';
const files = import.meta.glob<{ url: string }>('/src/assets/editorial/*.jpg.asset.json', { eager: true, import: 'default' });
const map: Record<string, string> = {};
for (const [path, mod] of Object.entries(files)) {
  const name = path.split('/').pop()!.replace('.jpg.asset.json', '');
  map[name] = mod.url;
}
/** Photo URL by gallery name, falling back to the main house photo. */
export function photo(name: string): string { return map[name] ?? home.url; }
