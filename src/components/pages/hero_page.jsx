"use client";
import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import styles from "@/styles/hero.module.css";
import Logo from "@/components/ui/logo";

function CarouselPlugin() {
  const plugin = React.useRef(
    Autoplay({ delay: 4000, stopOnInteraction: false }),
  );

  const images = [
    "/thai-food-takeout.jpg",
    "/flatlay-iron-skillet-with-meat-and-other-food.jpg",
    "/gourmet-lenz-PC3KocKThBE-unsplash.jpg",
    "/indian-food-on-restaurant-table.jpg",
    "/main2.jpg",
  ];

  return (
    <Carousel
      plugins={[plugin.current]}
      className="w-full"
      opts={{
        loop: true,
      }}
    >
      <CarouselContent className="ml-0">
        {images.map((image, index) => (
          <CarouselItem key={index} className="p-0 pl-0">
            {/* relative + a fixed height = what fill needs */}
            <div className="relative w-full h-[50vh] md:h-[65vh] lg:h-[75vh]">
              <Image
                src={image}
                alt={`Food image ${index + 1}`}
                fill
                sizes="100vw"
                priority={index === 0}
                className="object-cover"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 z-[5] bg-gradient-to-t from-black/75 via-black/45 to-black/30" />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>

      {/* Wave overlay: plain SVG, no fill needed */}
      <svg
        className="pointer-events-none absolute bottom-[-1px] left-0 z-10 w-full h-[50px] sm:h-[80px] lg:h-[120px]"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="#FEE2AC"
          d="M0,64 C240,120 480,0 720,48 C960,96 1200,110 1440,50 L1440,120 L0,120 Z"
        />
      </svg>
    </Carousel>
  );
}

function HeroPage() {
  return (
    <div>
      <CarouselPlugin />
      <nav className="absolute top-0 left-0 z-30 w-full px-10 flex items-center justify-between text-white">
        <Logo />

        <div className="flex gap-8">
          <a href="#">Home</a>
          <a href="#">Menu</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
          <a href="#">Location</a>
        </div>
        <button className="bg-[#FEE2AC] text-black px-6 py-3 rounded-full cursor-pointer hover:bg-[#F39A1E] transition-colors duration-300 hover:text-[#2B1A1A]">
          Order Now
        </button>
      </nav>

      <div className="absolute -top-45 inset-0 z-20 flex flex-col items-center justify-center text-center text-white px-6">
        <p className="uppercase tracking-[5px] text-sm mb-2">
          Welcome to Fine Dine Cuisine
        </p>

        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Experience the Art <br />
          of Fine Dining
        </h1>

        <button className="cursor-pointer bg-transparent font-bold text-white px-8 py-4 rounded-full border-1 border-[#FEE2AC] hover:bg-[#F39A1E] transition-colors duration-300 hover:text-[#2B1A1A] hover:border-white border-1">
          Explore Our Menu
        </button>
      </div>
    </div>
  );
}

export default HeroPage;
