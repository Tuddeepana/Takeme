import React from 'react';
import Link from "next/link";
import img from "@/assets/logo.png";
import Image from "next/image";

// import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer: React.FC = () => {
    return (
        <div
            className="flex w-full cursor-default p-[1rem] px-[2rem] pb-0 flex-col items-start gap-[0.625rem] border-t border-black">
            <div
                className="flex md:flex-row flex-col gap-[1rem] md:gap-[2rem] p-[1rem] justify-between items-center self-stretch">
                {/* Logo and Company Name */}
                <div className="flex flex-col items-center justify-center text-center">
                    <Image src={img.src} alt="Takemelk" width={80} height={80} />
                    <p className="text-black font-inter text-[1.2rem] font-semibold mt-2"><span className="text-[#93F0BD]">TakeMeLK</span> <br/>Taxi Tissamaharama</p>
                </div>

                {/* Description */}
                <p className="w-[80vw] md:w-[40%] text-black text-center font-inter text-[1rem] font-normal leading-normal">
                    Reliable, affordable, and always on time!<br/> We provide safe and comfortable rides 24/7, whether
                    you need a quick city trip, airport transfer, or long-distance travel. Book your ride today and
                    experience hassle-free transportation with professional drivers and top-notch service. Your journey,
                    our priority!
                </p>

                {/* Contact Information */}
                <div className="flex flex-col gap-4 md:min-w-[250px]">
                    {/*<h3 className="text-black font-inter text-[1.2rem] font-semibold">Contact Us</h3>*/}
                    <div className="flex flex-col gap-2">
                        <p className="text-black font-inter text-[0.9rem]">
                            <span className="font-semibold">Address:</span><br /> 1225, Vijithapura, 2 Govipola Mawatha<br/> Tissamaharama
                        </p>
                        <p className="text-black font-inter text-[0.9rem]">
                            <span className="font-semibold">Phone:</span><br /> +94 77 765 6843
                        </p>
                        <p className="text-black font-inter text-[0.9rem]">
                            <span className="font-semibold">email:</span><br /> suranga.sudusinghe84@gmail.com
                        </p>
                    </div>

                    {/* Social Media */}
                    {/*<div className="flex flex-col gap-2">*/}
                    {/*    <div className="flex gap-4">*/}
                    {/*        <Link href="https://facebook.com" className="text-black hover:text-gray-600">*/}
                    {/*            <i className="text-[1.5rem]"><FaFacebook /></i>*/}
                    {/*        </Link>*/}
                    {/*        <Link href="https://instagram.com" className="text-black hover:text-gray-600">*/}
                    {/*            <i className="text-[1.5rem]"><FaInstagram /></i>*/}
                    {/*        </Link>*/}
                    {/*        <Link href="https://twitter.com" className="text-black hover:text-gray-600">*/}
                    {/*            <i className="text-[1.5rem]"><FaTwitter /></i>*/}
                    {/*        </Link>*/}
                    {/*    </div>*/}
                    {/*</div>*/}
                </div>
            </div>

            {/* Copyright Section */}
            <div className="flex p-[0.625rem_0rem] justify-center items-center self-stretch border-t border-black">
                <p className="text-black text-center font-inter text-[0.8rem] font-normal leading-normal">
                    All Rights Reserved | Developed by <Link href={"https://www.wrenix.com"}> Wrenix</Link> 2025
                </p>
            </div>
        </div>
    );
};

export default Footer;
