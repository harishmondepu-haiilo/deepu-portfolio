import { MetadataRoute } from 'next'
 
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://bindu.dev',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
       url: 'https://bindu.dev/admin/login',
       lastModified: new Date(),
       changeFrequency: 'monthly',
       priority: 0.1,
     },
  ]
}
