import React from 'react';
import GoogleReviews from "@/components/GoogleReviews";
import TopSection from "@/components/TopSection";

const Reviews: React.FC = () => {
    return (
        <section id="reviews">
            <div className="flex flex-col gap-[3rem] w-screen bg-gradient-to-l from-blue-500 via-purple-500 to-pink-500">
                <TopSection title={"Our Reviews"}
                            description={"We invite you to try our services, and we personally guarantee that you will be completely satisfied."}/>
                <GoogleReviews/>
            </div>
        </section>
    );
};
export default Reviews;