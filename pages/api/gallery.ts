import type { NextApiRequest, NextApiResponse } from "next";
import { supabase } from "@/lib/supabaseClient";

type GalleryItem = {
  id: number;
  created_at: string;
  type: "image" | "video";
  url: string;
  title: string;
  order: number;
  user_id: string;
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    try {
      const { data, error } = await supabase
        .from("gallery")
        .select("id, created_at, type, url, title, order, user_id")
        .order("order", { ascending: true });

      if (error) throw error;

      const galleryItems = (data ?? []) as GalleryItem[];
      return res.status(200).json(galleryItems);
    } catch (error) {
      console.error("Supabase error:", error);
      return res.status(500).json({ error });
    }
  }

  res.setHeader("Allow", ["GET"]);
  return res.status(405).end(`Method ${req.method} Not Allowed`);
}
