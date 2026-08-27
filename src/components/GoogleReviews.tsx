"use client";

import {useEffect, useState} from "react";

interface GoogleReview {
    author_name: string;
    rating: number;
    text: string;
}

export default function GoogleReviews() {
    const [reviews, setReviews] = useState<GoogleReview[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        async function fetchReviews() {
            try {
                const response = await fetch("/api/google-reviews");
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Failed to fetch reviews");
                }

                console.log(data.reviews);
                setReviews(data.reviews);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Unknown error");
            } finally {
                setLoading(false);
            }
        }

        fetchReviews();
    }, []);

    if (loading) return <p>Loading reviews...</p>;
    if (error) return <p className="text-red-500">Error: {error}</p>;
console.log(reviews.length);
    return (
        <>
            <div className="flex flex-col items-center justify-center md:flex-row">
                <button
                    onClick={() => setCurrentIndex(currentIndex > 0 ? currentIndex - 1 : reviews.length - 1)}
                    className="p-2 bg-gray-200 px-3 rounded-full mb-4 md:mb-0"
                >
                    &#9664;
                </button>
                <div className="p-4 max-w-screen flex flex-col gap-4 justify-center md:flex-row">
                    {reviews.slice(currentIndex, currentIndex + 4).map((review, index) => (
                        <div key={index} className="border p-5 rounded-lg shadow-xl mb-4 w-full md:w-[20rem] bg-white">
                            <div className="flex w-full justify-between items-center mb-4">
                                <h3 className="font-semibold text-lg">{review.author_name}</h3>
                                <p className="text-yellow-500 text-sm">⭐ {review.rating}/5</p>
                            </div>
                            <p className="text-gray-700 text-base">{review.text}</p>
                        </div>
                    ))}
                </div>
                <button
                    onClick={() => setCurrentIndex((currentIndex + 1) % reviews.length)}
                    className="p-2 px-3 bg-gray-200 rounded-full mt-4 md:mt-0"
                >
                    &#9654;
                </button>
            </div>
        </>
    );
}
