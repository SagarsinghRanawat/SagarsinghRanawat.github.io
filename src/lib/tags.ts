import type { Group } from '../data/resume';

// Tag → skill-group colour. Tags not listed here render neutral (cream).
// Add a tag here only if it clearly belongs to one group; see DESIGN.md "Colour".
const tagGroups: Record<string, Group> = {
  java: 'lang', kotlin: 'lang', python: 'lang', typescript: 'lang', sql: 'lang',
  spring: 'fw', 'spring-boot': 'fw', hibernate: 'fw', junit: 'fw', testing: 'fw',
  kafka: 'data', redis: 'data', 'redis-streams': 'data', 'event-driven': 'data',
  messaging: 'data', postgres: 'data', mongodb: 'data', elasticsearch: 'data',
  kubernetes: 'ops', docker: 'ops', aws: 'ops', 'ci-cd': 'ops', observability: 'ops', devops: 'ops',
};

export const tagGroup = (tag: string): Group | undefined => tagGroups[tag.toLowerCase()];
