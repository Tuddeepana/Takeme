interface ServiceProps {
    title: string;
    description: string;
}

const TopSection: React.FC<ServiceProps> = ({ title, description }) => {
    return (
        <section id="services">
            <div className="flex p-[3.125rem_0.625rem] flex-col justify-center items-start gap-[3.125rem] self-stretch">
                <div className="flex p-[0rem_6.9375rem] md:flex-row flex-col justify-center items-center md:gap-[4.6875rem] self-stretch">
                    <h3 className="text-black font-inter text-[5rem] md:text-left text-center text-normal font-semibold leading-normal">
                        {title}
                    </h3>
                    <p className="text-[#2E2E2E] font-inter text-[1.25rem] font-normal leading-normal md:text-left text-center w-[80vw] md:w-[30%]">
                        {description}
                    </p>
                </div>
            </div>
        </section>
    );
};

export default TopSection;