import React from "react";
import { GoLocation } from "react-icons/go";
import locations from "./locations";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const LocationsCard: React.FC = () => {
  return (
    <Swiper
      modules={[Autoplay]}
      spaceBetween={30}
      slidesPerView={1}
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      breakpoints={{
        640: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      }}
      className="relative"
    >
      {locations.map((location, index) => (
        <SwiperSlide key={index}>
          <div className="rounded-xl bg-[#191919] m-4 group overflow-hidden flex flex-col justify-between items-center h-[500px]">
            <img
              className="object-cover transition-all group-hover:scale-105"
              src={location.image}
              alt={location.title}
            />
            <div className="text-lg md:text-xl font-bold pt-4 text-gray-300">
              {location.title}
            </div>
            <div className="p-4 flex justify-center gap-1  text-gray-400">
              <GoLocation className="size-6" /> {location.address}
            </div>
            <button className="w-full bg-[#2d2d2d] hover:bg-blue-700 transition-all p-2 cursor-pointer">
              اطلاعات بیشتر
            </button>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default LocationsCard;
