"use client";

import React, { useState, useEffect, useRef } from 'react';
import dayjs from "dayjs";
import pricingData from "../../public/pricing.json";
import { sendMessage, sendRideMessage } from "@/components/utils/messageUtils"

type VehicleType = "mini_car" | "sedan" | "kdh" | "kdh_high_roof";

export default function BookingTabs() {
    const [activeTab, setActiveTab] = useState<string>("Book a Ride");
    const [isAnimating, setIsAnimating] = useState<boolean>(false);
    const formContainerRef = useRef<HTMLDivElement>(null);

    const [destinations, setDestinations] = useState<{ id: number; destination: string }[]>([]);
    const [pickups, setPickups] = useState<{ id: number; pickup: string }[]>([]);
    const [pickUpDestination, setPickUpDestination] = useState<string>("");
    const [selectedDestination, setSelectedDestination] = useState<string>("");
    const [selectedVehicle, setSelectedVehicle] = useState<VehicleType | "">("");
    const [totalPrice, setTotalPrice] = useState<number>(0);
    const [pickUpDate, setPickUpDate] = useState<string>(dayjs().format("YYYY-MM-DD"));
    const [pickUpHour, setPickUpHour] = useState<string>(dayjs().format("HH"));
    const [pickUpMinute, setPickUpMinute] = useState<string>(dayjs().format("mm"));
    const [customMessage, setCustomMessage] = useState<string>("");

    // Handle tab changing with animation
    const handleTabChange = (tab: string) => {
        if (tab !== activeTab) {
            setIsAnimating(true);
            setTimeout(() => {
                setActiveTab(tab);
                setIsAnimating(false);
            }, 300);
        }
    };

    // Adjust container height after content changes
    useEffect(() => {
        if (formContainerRef.current) {
            formContainerRef.current.style.height = `${formContainerRef.current.scrollHeight}px`;
        }
    }, [activeTab, isAnimating]);

    useEffect(() => {
        const uniqueDestinations = Array.from(
            new Set(pricingData.map((item) => item.destination))
        ).map(destination => {
            return pricingData.find(item => item.destination === destination);
        }).filter(item => item !== undefined)
            .sort((a, b) => {
                if (a && b) {
                    return a.destination.localeCompare(b.destination);
                }
                return 0;
            });
        setDestinations(uniqueDestinations as { id: number; destination: string }[]);
    }, []);

    useEffect(() => {
        const uniquePickups = pricingData.reduce((acc, item) => {
            if (!acc.some(pickup => pickup.pickup === item.pickup)) {
                acc.push({ id: item.id, pickup: item.pickup });
            }
            return acc;
        }, [] as { id: number; pickup: string }[]);
        setPickups(uniquePickups);
    }, []);

    useEffect(() => {
        if (selectedDestination && selectedVehicle) {
            const selectedPricing = pricingData.find(
                (item) => item.destination === selectedDestination
            );
            if (selectedPricing) {
                setTotalPrice(selectedPricing[selectedVehicle as VehicleType]);
            }
        } else {
            setTotalPrice(0);
        }
    }, [selectedDestination, selectedVehicle]);

    const tabs: string[] = ["Book a Ride", "Book a Trip", "Custom Request"];

    return (
        <div className="max-w-md mx-auto p-4 border rounded-[1.875rem] shadow-md bg-white transition-all duration-500">
            <div className="flex justify-around mb-4">
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                            activeTab === tab
                                ? "bg-green-500 text-white"
                                : "text-gray-700 hover:text-gray-900"
                        }`}
                        onClick={() => handleTabChange(tab)}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div ref={formContainerRef} className="form-container overflow-hidden">
                {activeTab === "Book a Ride" && (
                    <div className={isAnimating ? "form-animate-out" : "form-animate-in"}>
                        <form className="space-y-4">
                            <div>
                                <label htmlFor="pickUpDestination" className="block mb-1 font-medium">
                                    Pickup Destination
                                </label>
                                <select
                                    id="pickUpDestination"
                                    name="pickUpDestination"
                                    className="w-full border rounded-lg p-2"
                                    value={pickUpDestination}
                                    onChange={(e) => setPickUpDestination(e.target.value)}>
                                    <option value="">Select Destination</option>
                                    {pickups.map((pickup) => (
                                        <option key={pickup.id} value={pickup.pickup}>{pickup.pickup}</option>))}
                                </select>
                            </div>

                            <div>
                                <label htmlFor="selectedDestination" className="block mb-1 font-medium">
                                    Drop Destination
                                </label>
                                <select
                                    id="selectedDestination"
                                    name="selectedDestination"
                                    className="w-full border rounded-lg p-2"
                                    value={selectedDestination}
                                    onChange={(e) => setSelectedDestination(e.target.value)}
                                >
                                    <option value="">Select Destination</option>
                                    {destinations.map((destination) => (
                                        <option key={destination.id} value={destination.destination}>
                                            {destination.destination}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label htmlFor="pickUpDate" className="block mb-1 font-medium">
                                    Pick-Up Date
                                </label>
                                <input
                                    id="pickUpDate"
                                    name="pickUpDate"
                                    type="date"
                                    className="w-full border rounded-lg p-2"
                                    required
                                    value={pickUpDate}
                                    onChange={(e) => setPickUpDate(e.target.value)}
                                />
                            </div>

                            <div>
                                <label htmlFor="pickUpHour" className="block mb-1 font-medium">
                                    Pick-Up Time (24-hr format)
                                </label>
                                <div className="flex space-x-2">
                                    <input
                                        id="pickUpHour"
                                        name="pickUpHour"
                                        type="number"
                                        min="0"
                                        max="23"
                                        placeholder="00"
                                        className="w-1/2 border rounded-lg p-2 text-center"
                                        required
                                        value={pickUpHour}
                                        onChange={(e) => setPickUpHour(e.target.value)}
                                    />
                                    <input
                                        id="pickUpMinute"
                                        name="pickUpMinute"
                                        type="number"
                                        min="0"
                                        max="59"
                                        placeholder="00"
                                        className="w-1/2 border rounded-lg p-2 text-center"
                                        value={pickUpMinute || "00"}
                                        onChange={(e) => setPickUpMinute(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="selectedVehicle" className="block mb-1 font-medium">
                                    Vehicle
                                </label>
                                <select
                                    id="selectedVehicle"
                                    name="selectedVehicle"
                                    className="w-full border rounded-lg p-2"
                                    value={selectedVehicle}
                                    onChange={(e) => setSelectedVehicle(e.target.value as VehicleType)}
                                >
                                    <option value="">Select Vehicle</option>
                                    <option value="mini_car">Mini Car</option>
                                    <option value="sedan">Sedan</option>
                                    <option value="kdh">KDH</option>
                                    <option value="kdh_high_roof">KDH High Roof</option>
                                </select>
                            </div>

                            <div className="flex justify-between items-center font-medium">
                                <span>Total Price</span>
                                <span>LKR {totalPrice.toFixed(2)}</span>
                            </div>

                            <button
                                type="button"
                                className="w-full bg-black text-white py-2 rounded-lg font-semibold hover:bg-gray-800 transition-all"
                                onClick={() => {
                                    if (selectedDestination && selectedVehicle && pickUpDate && pickUpHour && pickUpMinute) {
                                        const pickUpTime = `${pickUpHour}:${pickUpMinute}`;
                                        sendRideMessage(pickUpDestination, selectedDestination, selectedVehicle, totalPrice, pickUpDate, pickUpTime);
                                    } else {
                                        alert("Please fill in all required fields.");
                                    }
                                }}
                            >
                                Reserve Now
                            </button>
                        </form>
                    </div>
                )}

                {activeTab === "Book a Trip" && (
                    <div className={isAnimating ? "form-animate-out" : "form-animate-in"}>
                        <form className="space-y-4">
                            <div>
                                <label htmlFor="tripRequestMessage" className="block mb-1 font-medium">
                                    Explain your Need, we will help you
                                </label>
                                <textarea
                                    id="tripRequestMessage"
                                    name="tripRequestMessage"
                                    className="w-full border rounded-lg p-2"
                                    rows={4}
                                    placeholder="Write your trip request here..."
                                    value={customMessage}
                                    onChange={(e) => setCustomMessage(e.target.value)}
                                />
                            </div>
                            <button
                                type="button"
                                className="w-full bg-black text-white py-2 rounded-lg font-semibold hover:bg-gray-800 transition-all"
                                onClick={() => {
                                    if (customMessage) {
                                        sendMessage(customMessage);
                                    } else {
                                        alert("Please write a message.");
                                    }
                                }}
                            >
                                Reserve Now
                            </button>
                        </form>
                    </div>
                )}

                {activeTab === "Custom Request" && (
                    <div className={isAnimating ? "form-animate-out" : "form-animate-in"}>
                        <form className="space-y-4">
                            <div>
                                <label htmlFor="customRequestMessage" className="block mb-1 font-medium">
                                    Custom Message
                                </label>
                                <textarea
                                    id="customRequestMessage"
                                    name="customRequestMessage"
                                    className="w-full border rounded-lg p-2"
                                    rows={4}
                                    placeholder="Write your custom request here..."
                                    value={customMessage}
                                    onChange={(e) => setCustomMessage(e.target.value)}
                                />
                            </div>
                            <button
                                type="button"
                                className="w-full bg-black text-white py-2 rounded-lg font-semibold hover:bg-gray-800 transition-all"
                                onClick={() => {
                                    if (customMessage) {
                                        sendMessage(customMessage);
                                    } else {
                                        alert("Please write a message.");
                                    }
                                }}
                            >
                                Reserve Now
                            </button>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
}