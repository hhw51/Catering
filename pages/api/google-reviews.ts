import type { NextApiRequest, NextApiResponse } from "next";

const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY!;
const PLACE_IDS = process.env.PLACE_IDS?.split(",") || [];

type Review = {
  author_name: string;
  rating: number;
  text: string;
  time: number; // Unix timestamp
  relative_time_description: string;
  profile_photo_url: string;
};

async function fetchPlaceReviews(placeId: string): Promise<Review[]> {
  const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=reviews&key=${GOOGLE_API_KEY}`;
  const res = await fetch(url);
  const data = await res.json();

  if (!data.result || !data.result.reviews) return [];

  // Filter reviews rating >= 4
  return data.result.reviews.filter((r: Review) => r.rating >= 4);
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const allReviewsNested = await Promise.all(PLACE_IDS.map(fetchPlaceReviews));
    const allReviews = allReviewsNested.flat();

    // Sort by time descending (newest first)
    allReviews.sort((a, b) => b.time - a.time);

    res.status(200).json(allReviews);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch reviews" });
  }
}
