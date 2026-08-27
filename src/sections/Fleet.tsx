import React from 'react';
import TopSection from "@/components/TopSection";
import Image from 'next/image';

import miniCar from '/public/images/mini_car.png';
import sedan from '/public/images/sedan_car.png';
import van from '/public/images/kdh.png';

import user from '/public/svgs/users.svg';

const Fleet: React.FC = () => {
    const vehicles = [
        {
            "id": 1,
            "name": "Mini Car",
            "image": miniCar,
            "passengerCapacity": 4,
        },
        {
            "id": 2,
            "name": "Sedan",
            "image": sedan,
            "passengerCapacity": 4,
        },
        {
            "id": 3,
            "name": "KDH",
            "image": van,
            "passengerCapacity": 10,
        },
        {
            "id": 4,
            "name": "KDH - High Roof",
            "image": van,
            "passengerCapacity": 10,
        },
    ]

    return (
        <section id="fleet">
            <div className="flex flex-col gap-[3rem] w-screen">
                <TopSection title={"Our Fleet"}
                            description={"We invite you to try our services, and we personally guarantee that you will be completely satisfied."}/>
                <div className="flex flex-wrap w-[80%] justify-center items-center gap-[3rem] m-auto py-2">
                    {vehicles.map(vehicle => (
                        <div key={vehicle.id}
                             className="flex p-5 flex-col justify-center items-start gap-5 rounded-[1.25rem] bg-[#F4F4F4]">
                            <Image src={vehicle.image} alt={vehicle.name}
                                   className="flex w-[20rem] min-h-[13rem] p-[0.125rem_0rem] justify-center items-center rounded-[1.25rem] object-cover"/>
                            <div className="flex justify-between items-center self-stretch">
                                <h6 className="text-black font-inter text-[1.5625rem] text-normal font-semibold leading-normal">{vehicle.name}</h6>
                                <div
                                    className="flex p-[0.3125rem_0.625rem] justify-center items-center gap-[0.3125rem] rounded-[0.625rem] bg-[#CDCDCD]">
                                    <Image src={user} alt={"user"}/>
                                    <p className="text-[#797979] font-inter text-[1.25rem] text-center font-normal leading-normal">Max {vehicle.passengerCapacity}</p>
                                </div>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
};

export default Fleet;