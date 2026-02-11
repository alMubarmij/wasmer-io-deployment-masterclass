import Fuse from 'fuse.js';
import { cliGuide, frameworks, troubleshooting, Section, FrameworkGuide } from '@/data/content';
export type SearchResult = {
  item: Section | FrameworkGuide;
  type: 'guide' | 'framework' | 'troubleshooting';
  refIndex: number;
};
// Flatten data for search
const searchData = [
  ...cliGuide.map(item => ({ ...item, type: 'guide' })),
  ...frameworks.map(item => ({ ...item, type: 'framework', title: item.name, content: item.description })),
  ...troubleshooting.map(item => ({ ...item, type: 'troubleshooting' }))
];
const options = {
  keys: ['title', 'content', 'name', 'description'],
  threshold: 0.3,
  includeScore: true
};
const fuse = new Fuse(searchData, options);
export function searchContent(query: string) {
  if (!query) return [];
  return fuse.search(query);
}