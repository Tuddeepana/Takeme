"use client";

import React from 'react';
import TopSection from "@/components/TopSection";
import Image from 'next/image';

import miniCar from '/public/images/mini_car.jpeg';
import sedan from '/public/images/sedan_car.jpeg';
import kdh from '/public/images/kdh.jpeg';
import van from '/public/images/kdh_high.jpeg';

const Fleet: React.FC = () => {
    const vehicles = [
        {
            "id": 1,
            "name": "Mini Car",
            "description": "Perfect for small groups or couples, our mini cars offer excellent fuel efficiency and easy maneuverability through Sri Lanka's busy streets.",
            "image": miniCar,
            "passengerCapacity": 4,
        },
        {
            "id": 2,
            "name": "Sedan",
            "description": "Combining comfort with style, our sedans provide a smooth ride with ample luggage space, ideal for airport transfers and city tours.",
            "image": sedan,
            "passengerCapacity": 4,
        },
        {
            "id": 3,
            "name": "KDH",
            "description": "Spacious and comfortable, our KDH vans are perfect for medium-sized groups looking to travel together while enjoying panoramic views.",
            "image": kdh,
            "passengerCapacity": 10,
        },
        {
            "id": 4,
            "name": "KDH - High Roof",
            "description": "Our premium high-roof vans offer maximum headroom and seating for larger groups, ensuring comfort on even the longest journeys.",
            "image": van,
            "passengerCapacity": 14,
        },
    ]

    return (
        <section id="fleet" className="py-16 bg-gray-50 mx-auto">
            <div className="container mx-auto px-4 md:px-14">
                <TopSection
                    title="Our Premium Fleet"
                    description="Experience Sri Lanka in comfort and style with our diverse range of vehicles. Each meticulously maintained to ensure your journey is as enjoyable as your destination."
                    highlightWord="Fleet"
                    popupTitle="Our Premium TakeMeLK Fleet: Comfort, Style & Safety for Your Sri Lankan Journey"
                    paragraph={
                        <div className="flex flex-col gap-4 text-gray-700">
                            <p>
                                At TakeMeLK, we believe that your journey through Sri Lanka should be as comfortable and
                                enjoyable as your destination itself. That&apos;s why we take immense pride in offering a
                                meticulously curated and diverse range of premium vehicles, all part of the exclusive
                                TakeMeLK fleet, designed to cater to every travel need and preference. Whether you&apos;re
                                exploring the cultural richness of Sri Lanka, venturing
                                into the historical sites, or embarking on a scenic island-wide adventure, TakeMeLK
                                ensures you travel in unparalleled comfort and style.
                            </p>
                            <p>
                                Each vehicle in our TakeMeLK fleet undergoes rigorous, regular maintenance checks to
                                guarantee the highest standards of safety, cleanliness, and reliability. From the moment
                                you step into a TakeMeLK vehicle, you&apos;&apos;ll experience the difference: air-conditioned
                                comfort, ample legroom, and modern amenities that transform your travel time into a
                                relaxing part of your holiday.
                            </p>
                            <h3 className="font-bold">
                                Our premium TakeMeLK fleet includes:
                            </h3>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>
                                    <b>Comfortable Sedans:</b> Perfect for solo travelers, couples, or small families
                                    seeking
                                    efficient and stylish transport for airport transfers, city tours, or inter-city
                                    travel with TakeMeLK.
                                </li>
                                <li>
                                    <b>Spacious Vans:</b> Ideal for larger families, groups, or those requiring extra
                                    luggage
                                    space, ensuring everyone travels together comfortably and safely with TakeMeLK.
                                </li>
                                <li>
                                    <b>Luxury Vehicles:</b> For those desiring an elevated travel experience, our
                                    executive
                                    cars provide superior comfort and sophistication for special occasions or business
                                    travel facilitated by TakeMeLK.
                                </li>
                            </ul>
                            <p>
                                When you choose TakeMeLK, you&apos;re not just booking a ride; you&apos;re selecting a promise of
                                quality, punctuality, and a truly enjoyable transportation experience across Sri Lanka.
                                Let TakeMeLK elevate your travel – explore our premium fleet and discover the perfect
                                vehicle for your next unforgettable Sri Lankan adventure.
                            </p>
                        </div>
                    }
                />

                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                    {vehicles.map((vehicle, index) => (
                        <article
                            key={vehicle.id}
                            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in"
                            style={{animationDelay: `${index * 100}ms`}}
                        >
                            <div className="relative">
                                <div className="relative h-64 overflow-hidden">
                                    <Image
                                        src={vehicle.image}
                                        alt={`${vehicle.name} - ${vehicle.passengerCapacity} passenger vehicle`}
                                        fill
                                        className="object-cover transition-transform duration-500 hover:scale-105"
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                    />
                                    <div
                                        className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                                </div>

                                {/* Vehicle capacity badge */}
                                <div
                                    className="absolute top-4 right-4 bg-white/90 rounded-full py-1 px-3 shadow-md flex items-center gap-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#93F0BD]"
                                         viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                                              clipRule="evenodd"/>
                                    </svg>
                                    <span className="font-medium text-gray-800">Max {vehicle.passengerCapacity}</span>
                                </div>

                                {/* Accent bar */}
                                <div className="absolute left-0 top-0 h-full w-1 bg-[#93F0BD]"></div>
                            </div>

                            <div className="p-6">
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">{vehicle.name}</h3>
                                <p className="text-gray-600 mb-4">{vehicle.description}</p>

                                <div className="flex justify-between items-center">
                                    <span className="text-sm font-medium text-gray-500">
                                        Air Conditioned • Well-maintained
                                    </span>
                                    <button
                                        onClick={() => {
                                            const heroSection = document.getElementById('hero');
                                            if (heroSection) {
                                                heroSection.scrollIntoView({behavior: 'smooth'});
                                            }
                                        }}
                                        className="px-4 py-2 rounded-lg bg-transparent border border-[#93F0BD] text-gray-800 hover:bg-[#93F0BD] hover:text-white transition-colors duration-300 flex items-center gap-1"
                                    >
                                        Book Now
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none"
                                             viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                  d="M9 5l7 7-7 7"/>
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <button
                        onClick={() => {
                            const contactSection = document.getElementById('contact');
                            if (contactSection) {
                                contactSection.scrollIntoView({behavior: 'smooth'});
                            }
                        }}
                        className="px-8 py-3 bg-[#93F0BD] text-gray-900 font-medium rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300 inline-flex items-center"
                    >
                        Inquire About Our Fleet
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24"
                             stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                  d="M8 12h.01M12 12h.01M16 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Fleet;