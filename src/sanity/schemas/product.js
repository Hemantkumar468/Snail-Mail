export const product = {
  name: 'product',
  title: 'Shop Product',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Product Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'price',
      title: 'Price (in cents)',
      type: 'number',
      description: 'Stripe requires price in cents (e.g., $10.00 = 1000)',
      validation: (Rule) => Rule.required().positive(),
    },
    {
      name: 'stock',
      title: 'Stock Quantity',
      type: 'number',
      initialValue: 0,
      validation: (Rule) => Rule.min(0),
    },
    {
      name: 'images',
      title: 'Product Images',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
    },
    {
      name: 'type',
      title: 'Product Type',
      type: 'string',
      options: {
        list: [
          { title: 'Affirmation Cards', value: 'affirmation_cards' },
          { title: 'Planner Insert', value: 'planner_insert' },
          { title: 'Printable', value: 'printable' },
          { title: 'Other', value: 'other' },
        ],
      },
    },
    {
      name: 'isActive',
      title: 'Active in Shop',
      type: 'boolean',
      initialValue: true,
    }
  ],
}
