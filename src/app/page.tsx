import Hero from "@/sections/Hero";
import Services from "@/sections/Services";
import Fleet from "@/sections/Fleet";
import Reviews from "@/sections/Reviews";

export default function Home() {
    return (
        <div className="flex pb-[3.75rem] flex-col items-start gap-[6.25rem] overflow-x-hidden">
            <Hero />
            <Services />
            <Reviews />
            <Fleet />
        {/*    some comment. */}
        </div>
    );
}
