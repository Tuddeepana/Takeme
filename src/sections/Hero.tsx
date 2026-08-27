import React from 'react';
import Image from 'next/image';

import backgroundImage from '/public/images/hero_bg.jpeg';
import RideRequestForm from "@/components/RideRequestForm";

const Hero: React.FC = () => {
    return (
        <section id="hero" className="w-full flex pb-[1rem] justify-center min-h-[90vh]">
            <div
                className="md:w-[90%] rounded-[1.875rem] md:border md:border-black bg-transparent md:bg-black overflow-hidden relative">
                <Image src={backgroundImage} alt={"background Image"} width={1000} height={1000}
                       className="md:w-full hidden md:block absolute pointer-events-none md:opacity-50"/>
                <div
                    className="pt-[8rem] px-[1rem] pb-[3rem] md:absolute md:gap-0 gap-[15rem] flex md:flex-row flex-col w-full h-full md:p-[3rem] md:justify-between justify-center items-center flex-shrink-0">
                    <div className="flex w-[45%] flex-col items-center m-auto md:m-0 md:items-start flex-shrink-0">
                        <h3 className="md:text-white text-center md:text-left text-[4rem] text-normal font-semibold leading-normal">
                            Book a <span
                            className="text-[#93F0BD] font-kalam text-[4rem] font-bold leading-normal">Ride</span> to
                            your destination in Sri Lanka
                        </h3>
                    </div>
                    <div
                        className="flex flex-col items-center rounded-[1.875rem] shadow-[0px_0px_30px_10px_#93F0BD]">
                        <div className="flex items-center gap-[0.625rem]">
                            <RideRequestForm/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;