import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true, // enables authentication
  admin: {
    useAsTitle: 'email',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'age',
      type: 'number',
      required: true,
    },
    {
      name: 'school',
      type: 'upload',
      relationTo: 'media', // make sure "media" collection exists
      required: false,
      hasMany: false,
    },
  ],
}
