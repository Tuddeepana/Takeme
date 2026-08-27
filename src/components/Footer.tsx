import React from 'react';
import Link from "next/link";

const Footer: React.FC = () => {
    return (
        <div
            className="flex w-full cursor-default p-[1rem] pb-0 flex-col items-start gap-[0.625rem] border-t border-black">
            <div
                className="flex md:flex-row flex-col gap-[1rem] md:gap-0 p-[1rem] justify-between items-center self-stretch">
                <h1 className="text-black font-inter text-[2rem] font-normal leading-normal tracking-[0.625rem]">
                    LOGO
                </h1>
                <p className="w-[80vw] md:w-[50%] text-black text-center font-inter text-[1rem] font-normal leading-normal">
                    Reliable, affordable, and always on time!<br/> We provide safe and comfortable rides 24/7, whether you
                    need a quick city trip, airport transfer, or long-distance travel. Book your ride today and
                    experience hassle-free transportation with professional drivers and top-notch service. Your journey,
                    our priority!
                </p>
                <div className="flex items-center gap-[3rem]">
                    <Link href="#hero"
                          className="flex p-[0.6rem_1rem] justify-center items-center rounded-[0.625rem] bg-black text-white font-inter text-[1rem] font-medium leading-normal">
                        Book A Ride
                    </Link>
                </div>
            </div>
            <div className="flex p-[0.625rem_0rem] justify-center items-center self-stretch border-t border-black">
                <p className="text-black text-center font-inter text-[0.8rem] font-normal leading-normal">
                    All Rights Reserved | Developed by <Link href={"https://www.wrenix.com"}> Wrenix</Link>  2025
                </p>
            </div>
        </div>
    );
};

export default Footer;