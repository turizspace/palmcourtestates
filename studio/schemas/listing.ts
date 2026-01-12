export default {
  name: 'listing',
  title: 'Listing',
  type: 'document',
  fields: [
    { name: 'title', type: 'string', title: 'Title' },
    { name: 'slug', type: 'slug', options: { source: 'title' } },
    { name: 'price', type: 'number', title: 'Price (Ksh)' },
    { name: 'beds', type: 'number', title: 'Bedrooms' },
    { name: 'phase', type: 'reference', to: [{ type: 'phase' }] },
    { name: 'mainImage', type: 'image', title: 'Main Image' },
    { name: 'imageGallery', type: 'array', of: [{ type: 'image' }], title: 'Gallery' },
    { name: 'description', type: 'text' },
    { name: 'features', type: 'array', of: [{ type: 'string' }], title: 'Features' }
  ]
}
