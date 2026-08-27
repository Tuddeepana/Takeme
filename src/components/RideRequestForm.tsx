"use client"

import {useEffect, useState} from "react";
import pricingData from "../../public/pricing.json";
type VehicleType = "mini_car" | "sedan" | "kdh" | "kdh_high_roof";

import { sendRideMessage, sendMessage } from "@/components/utils/messageUtils"

export default function BookingTabs() {
    const [activeTab, setActiveTab] = useState<string>("Book a Ride");

    const [destinations, setDestinations] = useState<{ id: number; destination: string }[]>([]);
    const [selectedDestination, setSelectedDestination] = useState<string>("");
    const [selectedVehicle, setSelectedVehicle] = useState<VehicleType | "">("");
    const [totalPrice, setTotalPrice] = useState<number>(0);
    const [pickUpDate, setPickUpDate] = useState<string>("");
    const [pickUpHour, setPickUpHour] = useState<string>("");
    const [pickUpMinute, setPickUpMinute] = useState<string>("");
    const [customMessage, setCustomMessage] = useState<string>("");

    useEffect(() => {
        const uniqueDestinations = Array.from(
            new Set(pricingData.map((item) => ({id: item.id, destination: item.destination})))
        );
        setDestinations(uniqueDestinations);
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
        <div className="max-w-md mx-auto p-4 border rounded-[1.875rem] shadow-md bg-white">
            {/* Tab Buttons */}
            <div className="flex justify-around mb-4">
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                            activeTab === tab
                                ? "bg-green-500 text-white"
                                : "text-gray-700 hover:text-gray-900"
                        }`}
                        onClick={() => setActiveTab(tab)}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            {activeTab === "Book a Ride" && (
                <div>
                    <form className="space-y-4">
                        <div>
                            <label className="block mb-1 font-medium">Destination</label>
                            <select className="w-full border rounded-lg p-2" defaultValue="Katunayaka Air Port">
                                <option>Katunayaka Air Port</option>
                            </select>
                        </div>

                        <div>
                            <label className="block mb-1 font-medium">Destination</label>
                            <select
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
                            <label className="block mb-1 font-medium">Pick-Up Date</label>
                            <input type="date" className="w-full border rounded-lg p-2" required value={pickUpDate}
                                   onChange={(e) => setPickUpDate(e.target.value)}/>
                        </div>

                        <div>
                            <label className="block mb-1 font-medium">Pick-Up Time (24-hr format)</label>
                            <div className="flex space-x-2">
                                <input type="number" min="0" max="23" placeholder="00"
                                       className="w-1/2 border rounded-lg p-2 text-center" required value={pickUpHour}
                                       onChange={(e) => setPickUpHour(e.target.value)}/>
                                <input type="number" min="0" max="59" placeholder="00"
                                       className="w-1/2 border rounded-lg p-2 text-center"
                                       value={pickUpMinute || "00"} onChange={(e) => setPickUpMinute(e.target.value)}/>
                            </div>
                        </div>

                        <div>
                            <label className="block mb-1 font-medium">Vehicle</label>
                            <select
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
                            className="w-full bg-black text-white py-2 rounded-lg font-semibold hover:bg-gray-800"
                            onClick={() => {
                                if (selectedDestination && selectedVehicle && pickUpDate && pickUpHour && pickUpMinute) {
                                    const pickUpTime = `${pickUpHour}:${pickUpMinute}`;
                                    sendRideMessage(selectedDestination, selectedVehicle, totalPrice, pickUpDate, pickUpTime);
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
                <div>
                    <form className="space-y-4">
                        <div>
                            <label className="block mb-1 font-medium">Explain your Need, we will help you</label>
                            <textarea
                                className="w-full border rounded-lg p-2"
                                rows={4}
                                placeholder="Write your trip request here..."
                                value={customMessage}
                                onChange={(e) => setCustomMessage(e.target.value)}
                            />
                        </div>
                        <button
                            type="button"
                            className="w-full bg-black text-white py-2 rounded-lg font-semibold hover:bg-gray-800"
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
                <div>
                    <form className="space-y-4">
                        <div>
                            <label className="block mb-1 font-medium">Custom Message</label>
                            <textarea
                                className="w-full border rounded-lg p-2"
                                rows={4}
                                placeholder="Write your custom request here..."
                                value={customMessage}
                                onChange={(e) => setCustomMessage(e.target.value)}
                            />
                        </div>
                        <button
                            type="button"
                            className="w-full bg-black text-white py-2 rounded-lg font-semibold hover:bg-gray-800"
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
    );
}