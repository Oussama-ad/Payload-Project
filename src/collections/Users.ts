import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'firstname',
  },
  auth: true,
  fields: [
    // Email added by default
    // Add more fields as needed
    {
      name :"firstname" , 
      type: "text" , 
      required: true
    } , 
    {
      name : "age", 
      type : "number" , 
      required : true 
    }, 
    {
     name : "school" ,
     relationTo:"media" , 
     type :"upload" ,
     required : false ,  
     hasMany: false  , // to not allow it to have multiple uploaded files 
      }
  ],
}
