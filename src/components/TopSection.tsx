'use client';

import React, { useState } from 'react';

interface ServiceProps {
    title: string;
    description: string;
    highlightWord?: string;
    popupTitle?: string;
    paragraph?: string | React.ReactNode;
}

const TopSection: React.FC<ServiceProps> = ({ title, description, highlightWord, popupTitle, paragraph }) => {
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    // Function to render title with highlighted word
    const renderTitle = () => {
        if (!highlightWord) return title;

        const words = title.split(' ');
        return words.map((word, index) =>
            word.toLowerCase() === highlightWord.toLowerCase() ?
                <span key={index} className="text-[#93F0BD]">{word}</span> :
                <span key={index}>{word}{index < words.length - 1 ? ' ' : ''}</span>
        );
    };

    return (
        <section>
            <div className="flex md:p-[3.125rem_0.625rem] justify-center items-start self-stretch">
                <div className="flex md:p-[0rem_6.9375rem] flex-col justify-center items-center md:gap-[2rem] self-stretch">
                    <h2 className="text-black font-inter text-[3rem] md:text-[5rem] text-center text-normal font-semibold leading-normal">
                        {renderTitle()}
                    </h2>
                    <p className="text-[#2E2E2E] font-inter text-[1.2rem] font-normal leading-normal text-center w-[80vw]">
                        {description}
                    </p>

                    {/* Learn More button */}
                    <button
                        onClick={() => setIsPopupOpen(true)}
                        className="mt-6 px-6 py-2 bg-[#93F0BD] text-black font-medium rounded-lg hover:bg-opacity-80 transition-all"
                    >
                        Learn More
                    </button>
                </div>
            </div>

            {/* Popup/Modal */}
            {isPopupOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl p-6 md:p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto animate-fade-in">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl md:text-2xl font-bold">{popupTitle || title}</h3>
                            <button
                                onClick={() => setIsPopupOpen(false)}
                                className="text-gray-500 hover:text-black"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <div className="text-gray-700">
                            {typeof paragraph === 'string' ? (
                                <p className="leading-relaxed">{paragraph || description}</p>
                            ) : (
                                <div className="leading-relaxed">
                                    {paragraph || <p>{description}</p>}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default TopSection;