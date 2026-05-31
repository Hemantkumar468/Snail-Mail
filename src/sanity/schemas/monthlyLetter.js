export const monthlyLetter = {
  name: 'monthlyLetter',
  title: 'Monthly Letter',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'e.g., "August 2026: The Season of Harvest"',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'publishDate',
      title: 'Publish Date',
      type: 'date',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'theme',
      title: 'Monthly Theme',
      type: 'string',
    },
    {
      name: 'pdfFile',
      title: 'Letter PDF',
      type: 'file',
      description: 'Upload the PDF version of the monthly letter here',
      options: {
        accept: 'application/pdf'
      }
    },
    {
      name: 'calendarInserts',
      title: 'Calendar Inserts (ZIP/PDF)',
      type: 'file',
      description: 'Upload the downloadable calendar inserts for this month'
    },
    {
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }
  ],
}
