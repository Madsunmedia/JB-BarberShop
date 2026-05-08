import { NextResponse } from "next/server";
import { REVIEWS } from "@/lib/constants";

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId || apiKey.includes("XXX")) {
    console.warn("Using fallback reviews: Missing or invalid Google Places API keys.");
    return NextResponse.json({ source: "fallback", reviews: REVIEWS });
  }

  try {
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=name,rating,reviews&key=${apiKey}`;
    const res = await fetch(url, { next: { revalidate: 3600 * 12 } }); // Cache for 12 hours
    const data = await res.json();

    if (data.status === "OK" && data.result?.reviews) {
      // Filter for 5-star reviews only and map to our expected shape
      const formattedReviews = data.result.reviews
        .filter((r: any) => r.rating === 5)
        .map((r: any, index: number) => ({
          id: index,
          name: r.author_name,
          rating: r.rating,
          text: r.text,
          date: new Date(r.time * 1000).toISOString().split('T')[0],
          source: "Google"
        }));
      
      // If no 5 star reviews (unlikely, but safe check), fallback
      if(formattedReviews.length > 0) {
        return NextResponse.json({ source: "google", reviews: formattedReviews });
      }
    }
    
    // Default fallback if API succeeds but data is empty/weird
    return NextResponse.json({ source: "fallback", reviews: REVIEWS });
    
  } catch (error) {
    console.error("Error fetching Google Reviews:", error);
    return NextResponse.json({ source: "fallback", reviews: REVIEWS }, { status: 200 }); // Returning 200 with fallback so UI doesn't crash
  }
}
