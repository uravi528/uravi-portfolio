
import { z } from 'zod';

const slug = z.string()
  .min(1)
  .max(100)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

const shortText = z.string()
  .trim()
  .min(1)
  .max(200);

const longText = z.string()
  .trim()
  .min(1)
  .max(30000);

const httpsUrl = z.string()
  .url()
  .refine(value => value.startsWith('https://'));

export const projectSchema = z.object({
  id: slug,
  title: shortText,
  subtitle: shortText,
  kind: shortText,
  date: shortText,
  status: shortText,
  summary: longText,
  detail: longText,
  tools: z.string().max(2000),
  role: shortText,
  environment: shortText,
  featured: z.boolean(),

  sections: z.array(
    z.object({
      title: shortText,
      text: longText,
      points: z.array(longText).max(30).optional(),
    }).strict()
  ).max(30),

  technical: z.array(
    z.object({
      name: shortText,
      description: longText,
    }).strict()
  ).max(30),

  accessibility: longText,
  confidentiality: longText,
  reflection: z.array(longText).max(30),
  lessons: z.array(longText).max(30),
  limitations: z.array(longText).max(30),
  next: z.array(longText).max(30),
  external: httpsUrl.optional(),
}).strict();

export const noteSchema = z.object({
  id: slug,
  title: shortText,

  category: z.enum([
    'Cybersecurity',
    'Technology',
    'Creative technology',
  ]),

  format: shortText,
  date: shortText,
  summary: longText,

  tags: z.array(shortText).max(15),

  sections: z.array(
    z.object({
      title: shortText,
      text: longText,
      code: z.string().max(20000).optional(),
    }).strict()
  ).min(1).max(30),

  takeaway: longText,

  related: z.string()
    .regex(/^\/projects\/[a-z0-9-]+$/)
    .optional(),

  references: z.array(
    z.object({
      title: shortText,
      url: httpsUrl,
    }).strict()
  ).max(30).optional(),
}).strict();

function uniqueIds(items: { id: string }[]) {
  return new Set(items.map(item => item.id)).size
    === items.length;
}

export const projectsSchema = z.array(projectSchema)
  .max(100)
  .refine(uniqueIds, 'Duplicate project IDs');

export const notesSchema = z.array(noteSchema)
  .max(200)
  .refine(uniqueIds, 'Duplicate note IDs');

export const publishSchema = z.object({
  collection: z.enum(['projects', 'notes']),

  expectedSha: z.string()
    .regex(/^[a-f0-9]{40}$/)
    .nullable(),

  confirmed: z.literal(true),
  data: z.unknown(),
}).strict();
