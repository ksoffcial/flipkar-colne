import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { useState,useEffect } from "react";

const images = [
    "https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/104341249fe40f1d.jpg?q=60",
    "https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/122911c45334a187.jpg?q=60",
    "https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/2e0f4539e3d12acf.jpeg?q=60",
    "https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/6cbfac6f1b2702a4.jpg?q=60",
    "https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/3f1f95e183bcbd94.jpeg?q=60",
    "https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/5adcd1dbd3025bc8.jpeg?q=60"
];


export default function Cur() {
    const [index, setIndex] = useState(0);

    const next = () => setIndex((prev) => (prev + 1) % images.length);
    const prev = () => setIndex((prev) => (prev - 1 + images.length) % images.length);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % images.length);
        }, 2000); // change every 3 seconds
        return () => clearInterval(interval); // cleanup
    }, []);


    return (
        <div className="px-4 mt-4">
            <div className="relative">
                <img
                    src={images[index]}
                    alt="carousel"
                    className="w-full h-full object-cover transition-all duration-500"
                />

                {/* Navigation buttons */}
                <button
                    onClick={prev}
                    className="absolute  top-1/2 -translate-y-1/2 bg-white h-16 px-1 cursor-pointer"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                    </svg>

                </button>
                <button
                    onClick={next}
                    className="absolute right-0 top-1/2 -translate-y-1/2 bg-white h-16 px-1 cursor-pointer "
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                    </svg>

                </button>
            </div>
        </div>
    );
}

