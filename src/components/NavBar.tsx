import React from "react";
import Link from "next/link";

const NavBar: React.FC = () => {
    return (
        <div className="flex w-full p-[1rem] justify-center md:justify-between items-center">
            <h1 className="text-black text-[2rem] not-italic font-normal leading-normal tracking-[0.625rem]">LOGO</h1>
            <div className="hidden md:flex items-center gap-[2rem]">
                <Link href="#services" className="text-black font-inter text-[1rem] text-normal font-medium leading-normal">
                    Our Services
                </Link>
                <Link href="#fleet"
                    className="flex p-[0.6rem_1rem] justify-center items-center rounded-[0.625rem] bg-black text-white text-[1rem] text-normal font-medium leading-normal">
                    Our Fleet
                </Link>
            </div>
        </div>
    );
};

export default NavBar;