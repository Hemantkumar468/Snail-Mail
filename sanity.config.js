import { defineConfig } from 'sanity'
import { deskTool } from 'sanity/desk'
import { schema } from './src/sanity/schema'

export default defineConfig({
  basePath: '/admin/studio',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'dummy-project',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  title: 'Snail Mail Studio',

  plugins: [deskTool()],

  schema: {
    types: schema.types,
  },
})
