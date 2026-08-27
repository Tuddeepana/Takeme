import React from 'react';
import TopSection from "@/components/TopSection";
import Image from "next/image";

import vehicleImage from "/public/images/taxi_img.jpeg";

const Services: React.FC = () => {
    const services = [
        {
            "id": 1,
            "title": "Airport Transfers",
            "description": "We provide airport transfers to and from any airport in Sri Lanka.",
            "image": vehicleImage
        },
        {
            "id": 2,
            "title": "Day Tours",
            "description": "We provide day tours to any location in Sri Lanka.",
            "image": vehicleImage
        },
        {
            "id": 3,
            "title": "Long Tours",
            "description": "We provide long tours to any location in Sri Lanka.",
            "image": vehicleImage
        },
        {
            "id": 4,
            "title": "Wedding Hires",
            "description": "We provide wedding hires to any location in Sri Lanka.",
            "image": vehicleImage
        },
        {
            "id": 5,
            "title": "Hotel Transfers",
            "description": "We provide hotel transfers to and from any hotel in Sri Lanka.",
            "image": vehicleImage
        }
    ]
    return (
        <section id="services">
            <div className="flex flex-col gap-[3rem] w-screen">
                <TopSection title={"Services"}
                            description={"We invite you to try our services, and we personally guarantee that you will be completely satisfied."}/>
                <div className="flex flex-wrap w-[80%] justify-center items-center gap-[3rem] m-auto py-2">
                    {services.map(service => (
                        <div key={service.id}
                             className="flex flex-col p-[1rem] items-center gap-[1rem] rounded-[1rem] bg-[#e9e9e9]">
                            <Image src={service.image} alt="vehicle image" height={200} width={300}
                                   className="flex flex-col justify-center items-center rounded-[1.25rem]"/>
                            <div className="flex flex-col justify-center items-center max-w-[19rem] px-5 text-center gap-[1rem] self-stretch">
                                <h4 className="text-black font-inter text-[1.2rem] font-semibold leading-normal">
                                    {service.title}
                                </h4>
                                <p className="text-black font-inter text-[1rem] font-normal leading-normal">
                                    {service.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;