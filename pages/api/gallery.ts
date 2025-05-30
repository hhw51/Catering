import type { NextApiRequest, NextApiResponse } from 'next';
import { supabase } from '@/lib/supabaseClient';

type GalleryItem = {
  id: string;
  type: 'image' | 'video';
  url: string;
  title: string;
  visible: boolean;
  created_at: string;
  updated_at: string;
  order: number; // Assuming `order` field exists in your database
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    try {
      // Query for gallery items that are visible and sorted by `order` field
      const { data, error } = await supabase
        .from('gallery')
        .select('id, type, url, title, order') // Make sure to include the `order` field
        .order('order', { ascending: true }); // Sort by the `order` field

      if (error) throw error;

      const galleryItems = data as GalleryItem[] | null;
      return res.status(200).json(galleryItems);
    } catch (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({ error: error });
    }
  }

  // Return 405 Method Not Allowed for any method other than GET
  res.setHeader('Allow', ['GET']);
  return res.status(405).end(`Method ${req.method} Not Allowed`);
}
