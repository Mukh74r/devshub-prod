import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'DevsHub — Global Online Hackathon Platform',
    short_name: 'DevsHub',
    description: 'The Open-Source Global Online Hackathon Operating System for builders, organizers, and judges.',
    start_url: '/',
    display: 'standalone',
    background_color: '#080c14',
    theme_color: '#2563eb',
    icons: [
      {
        src: '/icon',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  };
}
