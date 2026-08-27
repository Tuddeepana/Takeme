import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

interface GoogleReview {
    author_name: string;
    rating: number;
    text: string;
}

interface GooglePlaceDetailsResponse {
    result?: {
        reviews?: GoogleReview[];
    };
    next_page_token?: string;
}

const reviewsFilePath = path.join(process.cwd(), "reviews.json");

async function fetchReviews(apiUrl: string): Promise<GooglePlaceDetailsResponse> {
    const response = await fetch(apiUrl);
    return response.json();
}

export async function GET() {
    const { NEXT_PUBLIC_GOOGLE_PLACES_API_KEY, NEXT_PUBLIC_GOOGLE_PLACE_ID } = process.env;

    if (!NEXT_PUBLIC_GOOGLE_PLACES_API_KEY || !NEXT_PUBLIC_GOOGLE_PLACE_ID) {
        return NextResponse.json({ message: "Missing API key or Place ID" }, { status: 500 });
    }

    let apiUrl = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${NEXT_PUBLIC_GOOGLE_PLACE_ID}&fields=reviews&key=${NEXT_PUBLIC_GOOGLE_PLACES_API_KEY}`;
    let allReviews: GoogleReview[] = [];
    let nextPageToken: string | undefined;

    try {
        do {
            const data: GooglePlaceDetailsResponse = await fetchReviews(apiUrl);

            if (data.result?.reviews) {
                allReviews = allReviews.concat(data.result.reviews);
            }

            nextPageToken = data.next_page_token;
            if (nextPageToken) {
                apiUrl = `https://maps.googleapis.com/maps/api/place/details/json?pagetoken=${nextPageToken}&key=${NEXT_PUBLIC_GOOGLE_PLACES_API_KEY}`;
                await new Promise(resolve => setTimeout(resolve, 2000)); // Wait for 2 seconds before making the next request
            }
        } while (nextPageToken);

        fs.writeFileSync(reviewsFilePath, JSON.stringify(allReviews, null, 2));

        return NextResponse.json({ reviews: allReviews }, { status: 200 });
    } catch (error) {
        console.error("Error fetching Google Reviews:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}