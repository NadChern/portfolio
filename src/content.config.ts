import { defineCollection, z } from 'astro:content';

const landingCollection = defineCollection({
  type: 'content',
  schema: z.discriminatedUnion('section', [
    z.object({
      section: z.literal('hero'),
      name: z.string(),
      pronouns: z.string().optional(),
      title: z.string(),
      location: z.string(),
      badge: z.string().optional(),
      lead: z.string(),
      links: z.object({
        cv: z.string(),
        github: z.string().url(),
        linkedin: z.string().url(),
      }),
    }),
    z.object({
      section: z.literal('about'),
      heading: z.string(),
      skills: z.array(z.string()),
      highlights: z.array(z.string()).optional(),
    }),
    z.object({
      section: z.literal('experience'),
      heading: z.string(),
      items: z.array(z.object({
        role: z.string(),
        org: z.string(),
        location: z.string().optional(),
        start: z.string(),
        end: z.string(),
        bullets: z.array(z.string()),
      })),
    }),
    z.object({
      section: z.literal('education'),
      heading: z.string(),
      items: z.array(z.object({
        degree: z.string(),
        institution: z.string(),
        location: z.string().optional(),
        start: z.string().optional(),
        end: z.string().optional(),
        bullets: z.array(z.string()).optional(),
      })),
    }),
    z.object({
      section: z.literal('certifications'),
      heading: z.string(),
      items: z.array(z.object({
        name: z.string(),
        issuer: z.string(),
        start: z.string().optional(),
        end: z.string().optional(),
        bullets: z.array(z.string()).optional(),
      })),
    }),
    z.object({
      section: z.literal('portfolio'),
      heading: z.string(),
      items: z.array(z.object({
        title: z.string(),
        subtitle: z.string(),
        description: z.string(),
        stack: z.array(z.string()),
        image: z.string(),
        links: z
          .object({
            github: z.string().url().optional(),
            doc: z.string().url().optional(),
          })
          .optional(),
      })),
    }),
    z.object({
      section: z.literal('footer'),
      heading: z.string(),
      email: z.string(),
      socials: z.array(
        z.object({
          label: z.string(),
          url: z.string().url(),
        })
      ),
    }),
  ]),
});

const blogCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = {
  landing: landingCollection,
  blog: blogCollection,
};
