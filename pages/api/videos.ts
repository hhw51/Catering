// pages/api/videos.ts
import type { NextApiRequest, NextApiResponse } from "next";
import { supabase } from "@/lib/supabaseClient";

type Video = {
  id: string;
  title: string;
  youtube_url: string;
  visible: boolean;
  created_at: string;
  updated_at: string;
};
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method === "GET") {
      const { data, error } = await supabase
        .from("videos")
        .select("*")
        .eq("visible", true)
        .order("created_at", { ascending: false });
  
      if (error) {
        console.error("Supabase error:", error);
        return res.status(500).json({ error: error.message });
      }
  
      console.log("Videos fetched from Supabase:", data);
  
      const videos = data as Video[] | null;
  
      return res.status(200).json(videos);
    }
    res.setHeader("Allow", ["GET"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
  