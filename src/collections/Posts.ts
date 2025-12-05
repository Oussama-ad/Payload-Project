import type { CollectionConfig } from 'payload'

export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: {
    useAsTitle: 'Post Title',
  },
  auth: true,
  fields: [
    {
      name: "Post Title",
      type: "text",
      required: true,} , 
  {
    name : "likes" , 
    type : "number" , 
    required : true 
  }
  ], 

}
