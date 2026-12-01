import type { NextApiRequest, NextApiResponse } from "next";
import { supabase } from "@/lib/supabaseClient";

type Video = {
  id: string;
  title: string;
  youtube_url: string;
  visible: boolean;
  created_at: string;
  order: number;
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    const { data, error } = await supabase
      .from("videos")
      .select("id, title, youtube_url, visible, created_at, order")
      .eq("visible", true)
      .order("order", { ascending: true });

    if (error) {
      console.error("Supabase error:", error);
      return res.status(500).json({ error: error.message });
    }

    const videos = (data ?? []) as Video[];
    return res.status(200).json(videos);
  }

  res.setHeader("Allow", ["GET"]);
  return res.status(405).end(`Method ${req.method} Not Allowed`);
}
