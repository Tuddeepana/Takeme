"use client";

import React from 'react';
import Image from 'next/image';
import TopSection from "@/components/TopSection";
import aboutImage from '/public/images/about_us.jpg';
import SectionHeading from "@/components/SectionHeading";

const AboutUs: React.FC = () => {
    const stats = [
        {value: "10+", label: "Professional Drivers"},
        {value: "24/7", label: "Service Available"},
        {value: "100+", label: "Destinations"},
        {value: "100%", label: "Customer Satisfaction"}
    ];

    return (
        <section id="about" className="py-4 mx-auto relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-gray-50">
                <div className="absolute top-10 left-10 w-72 h-72 bg-[#93F0BD]/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#93F0BD]/10 rounded-full blur-3xl"></div>
            </div>

            <div className="container mx-auto px-4 md:px-14 relative z-10">
                <TopSection
                    title="About TakeMeLK"
                    description="We provide reliable and comfortable transportation services across Sri Lanka, connecting travelers with professional drivers for a seamless journey experience."
                    highlightWord="TakeMeLK"
                    popupTitle="About TakeMeLK: Your Premier Transportation Partner in Sri Lanka"
                    paragraph={
                        <div className="flex flex-col gap-4 text-gray-700">
                            <p>
                                At TakeMeLK, we are dedicated to redefining your travel experience across the beautiful
                                island of Sri Lanka. As a leading transportation service, TakeMeLK specializes in
                                providing reliable, comfortable, and safe journeys for both local and international
                                travelers. Our mission at TakeMeLK is to seamlessly connect you with a network of highly
                                professional, experienced, and courteous drivers, ensuring every trip is not just a
                                ride, but a part of your unforgettable Sri Lankan adventure.
                            </p>
                            <p>
                                From the bustling streets of Colombo to the serene beaches of Mirissa, the cultural
                                heartland of Kandy, and the ancient cities of Sigiriya and Anuradhapura, TakeMeLK covers
                                every corner of Sri Lanka. We understand that efficient and hassle-free transportation
                                is crucial for a truly enjoyable trip, which is why TakeMeLK offers a diverse fleet of
                                well-maintained vehicles to suit every need and group size – from comfortable sedans for
                                solo explorers or couples, to spacious vans for families and tour groups.
                            </p>
                            <p>
                                Choosing TakeMeLK means opting for peace of mind. We prioritize your safety and
                                satisfaction above all else. Our advanced booking system makes planning your journeys
                                effortless, allowing you to secure your transportation with TakeMeLK well in advance.
                                Whether you require airport transfers, inter-city travel, bespoke tour packages, or
                                daily commutes, TakeMeLK is your trusted partner for a seamless journey experience.
                                Discover the true essence of Sri Lanka with TakeMeLK – where reliability meets comfort,
                                and every mile is a pleasure. Experience the difference with TakeMeLK and let us take
                                you on an incredible journey.
                            </p>
                        </div>
                    }
                />

                <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Image Section */}
                    <div className=" hidden md:block bg-white rounded-2xl shadow-lg p-6 animate-fade-in">
                        <div className="relative">
                            <div className="absolute left-0 top-0 h-full w-1 bg-[#93F0BD]"></div>
                            <div className="relative h-[400px] w-full rounded-xl overflow-hidden">
                                <Image
                                    src={aboutImage}
                                    alt="About TakeMeLK"
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="hover:scale-105 transition-all duration-700 object-cover"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="bg-white rounded-2xl shadow-lg p-8 animate-fade-in"
                         style={{animationDelay: "100ms"}}>
                        <SectionHeading title="Why Choose Us"/>

                        <p className="text-gray-600 mb-8">
                            At TakeMeLK, we take pride in delivering exceptional transportation services with a focus on
                            reliability,
                            comfort, and customer satisfaction. Our team of experienced drivers knows every corner of
                            Sri Lanka,
                            ensuring you reach your destination safely and on time.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {stats.map((stat, index) => (
                                <div
                                    key={index}
                                    className="flex flex-col items-center p-4 bg-gray-50 rounded-lg border border-gray-100 hover:shadow-md transition-all duration-300"
                                    style={{animationDelay: `${index * 100}ms`}}
                                >
                                    <span className="text-[#93F0BD] font-bold text-3xl mb-2">{stat.value}</span>
                                    <p className="text-center text-gray-600 text-sm">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutUs;