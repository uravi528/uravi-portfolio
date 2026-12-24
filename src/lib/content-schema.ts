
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
      url: z.string().url().refine(
        value => value.startsWith('https://')
      ),
    }).strict()
  ).max(30).optional(),

}).strict();
