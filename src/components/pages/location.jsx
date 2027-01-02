import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

function LocationPage() {
  return (
    <div
      id="LocationPage"
      className="w-full m-0 p-[50px] h-[100vh] bg-[#FFF7EA] text-[#9B1C22] text-left"
    >
      <div className="grid grid-cols-2 h-full gap-8 w-full">
        <div className="p-0 text-3xl font-bold rounded-xl grid grid-row-12">
          <h2 className="flex items-center text-3xl font-extrabold mb-4 px-4 text-left">
            Find your way here
          </h2>
          <Separator
            orientation="horizontal"
            decorative
            className="w-full !h-[1px] !bg-white my-2"
          />
          <div className="grid grid-cols-2">
            <p className="text-lg font-normal p-2">Address</p>
            <div className="grid grid-rows-2 gap-2 p-2">
              <p className="text-lg ">Nyamekye, Rita Ln, Lapaz</p>
              <p className="text-lg font-normal ">JP2Q+5G Lapaz</p>
            </div>
          </div>
          <Separator
            orientation="horizontal"
            decorative
            className="w-full !h-[1px] !bg-white my-2"
          />
          <div className="grid grid-cols-2 gap-2">
            <p className="text-lg font-normal p-2 ">Phone</p>
            <div className="grid gap-2  p-2">
              <a
                className="text-lg "
                href="tel:+233243253552"
                target="_blank"
                rel="noopener noreferrer"
              >
                024 325 3552
              </a>
            </div>
          </div>
          <Separator
            orientation="horizontal"
            decorative
            className="w-full !h-[1px] !bg-white my-2"
          />
          <div className="grid grid-cols-2 gap-2">
            <p className="text-lg font-normal p-2 ">Hours</p>
            <div className="grid grid-rows-2 gap-2  p-2">
              <p className="text-lg ">Open Daily</p>
              <p className="text-lg font-normal ">Closes 9pm</p>
            </div>
          </div>
          <Separator
            orientation="horizontal"
            decorative
            className="w-full !h-[1px] !bg-white my-2"
          />
          <div className="grid grid-cols-2 gap-2">
            <p className="text-lg font-normal p-2 ">Service</p>
            <div className="grid gap-2 p-2">
              <p className="text-lg ">Dine-in · Takeaway · Delivery</p>
            </div>
          </div>
          <Separator
            orientation="horizontal"
            decorative
            className="w-full !h-[1px] !bg-white my-2"
          />
          <div className="grid grid-cols-2 gap-4">
            <Button
              asChild
              className="text-white text-lg  h-[60px] w-full bg-[#9B1C22] hover:bg-[#751319]"
            >
              <a href="https://www.google.com/maps/place/PURE+HERITAGE+SCHOOL/@5.6003636,-0.2612385,20z/data=!4m14!1m7!3m6!1s0xfdf99d6c17017dd:0x634e6ebe2cb18ac2!2sCelebrity+Studio!8m2!3d5.6004951!4d-0.26104!16s%2Fg%2F11rg79y57r!3m5!1s0xfdf99c12b8a37cb:0x7c8c4f49f3ab44ab!8m2!3d5.6003788!4d-0.261207!16s%2Fg%2F11s4274s8v?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D">
                Open in Maps
              </a>
            </Button>
            <Button
              asChild
              className="text-[#9B1C22] text-lg font-bold  border-white h-[60px] w-full bg-transparent border-2  hover:border-[#9B1C22] hover:bg-transparent hover:text-[#2B1A1A] transition-colors duration-300"
            >
              <a href="tel:+233243253552">Call to book</a>
            </Button>
          </div>
        </div>
        <div className="text-3xl font-bold rounded-xl flex justify-center items-center">
          <iframe
            title="Pure Heritage School Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d496.34675529393996!2d-0.2612384878273178!3d5.600363626137727!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf99c12b8a37cb%3A0x7c8c4f49f3ab44ab!2sPURE%20HERITAGE%20SCHOOL!5e0!3m2!1sen!2sgh!4v1798814681136!5m2!1sen!2sgh"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>
    </div>
  );
}

export default LocationPage;
