import { defineCollection, defineConfig, defaultSchema, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    blog: defineCollection({
      label: 'Blog posts',
      schema: defaultSchema.extend({
        category: fields.textarea(),
        author: fields.textarea().optional(),
      }),
    }),
  },
})
