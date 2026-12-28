"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import React from "react";
import { Motorbike, Utensils, ChefHat } from "lucide-react";
import { Separator } from "@/components/ui/separator";

function ServicesPage() {
  return (
    <div
      id="ServicesPageServicesPage"
      className="bg-[#FEE2AC] flex flex-col items-center justify-center"
    >
      <h1 className="text-5xl md:text-2xl mb-6 text-center flex flex-col items-center justify-center">
        We Provide Best Services
      </h1>
      <Separator
        orientation="horizontal"
        decorative
        className="!w-[300px] !h-[1px] !bg-white my-4"
      />
      <div className="grid gap-8 my-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12 pb-10">
        <Card className="group relative w-full overflow-hidden rounded-2xl border-0 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:bg-E8ECF0 hover:shadow-xl">
          <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#9B1C22] to-[#F39A1E] transition-transform duration-300 group-hover:scale-x-100" />
          <CardHeader className="flex w-full flex-col items-center justify-center gap-4 pt-10">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF1DC] transition-colors duration-300 group-hover:bg-[#9B1C22]">
              <Utensils className="h-8 w-8 text-[#F39A1E] transition-colors duration-300 group-hover:text-white" />
            </div>
            <CardTitle className="flex w-full items-center justify-center text-xl font-bold text-[#2B1A1A]">
              Quality Ingredients
            </CardTitle>
          </CardHeader>
          <CardContent className="flex w-full items-center justify-center pb-10 text-center">
            <p className="max-w-xs leading-relaxed text-[#4A4040]">
              We use only the finest ingredients in our dishes.
            </p>
          </CardContent>
        </Card>

        <Card className="group relative w-full overflow-hidden rounded-2xl border-0 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:bg-E8ECF0 hover:shadow-xl">
          <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#9B1C22] to-[#F39A1E] transition-transform duration-300 group-hover:scale-x-100" />
          <CardHeader className="flex w-full flex-col items-center justify-center gap-4 pt-10">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF1DC] transition-colors duration-300 group-hover:bg-[#9B1C22]">
              <ChefHat className="h-8 w-8 text-[#F39A1E] transition-colors duration-300 group-hover:text-white" />
            </div>
            <CardTitle className="flex w-full items-center justify-center text-xl font-bold text-[#2B1A1A]">
              Expert Chefs
            </CardTitle>
          </CardHeader>
          <CardContent className="flex w-full items-center justify-center pb-10 text-center">
            <p className="max-w-xs leading-relaxed text-[#4A4040]">
              Our experienced chefs prepare delicious meals for you.
            </p>
          </CardContent>
        </Card>

        <Card className="group relative w-full overflow-hidden rounded-2xl border-0 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:bg-E8ECF0 hover:shadow-xl">
          <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#9B1C22] to-[#F39A1E] transition-transform duration-300 group-hover:scale-x-100" />
          <CardHeader className="flex w-full flex-col items-center justify-center gap-4 pt-10">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF1DC] transition-colors duration-300 group-hover:bg-[#9B1C22]">
              <Motorbike className="h-8 w-8 text-[#F39A1E] transition-colors duration-300 group-hover:text-white" />
            </div>
            <CardTitle className="flex w-full items-center justify-center text-xl font-bold text-[#2B1A1A]">
              Fast Delivery
            </CardTitle>
          </CardHeader>
          <CardContent className="flex w-full items-center justify-center pb-10 text-center">
            <p className="max-w-xs leading-relaxed text-[#4A4040]">
              Get your food delivered quickly and efficiently.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default ServicesPage;
