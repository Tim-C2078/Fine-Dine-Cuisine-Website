import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function AboutUsPage() {
  return (
    <div
      id="AboutUsPage"
      className="bg-[white] flex flex-col items-center justify-center p-0 m-0 w-full"
    >
      <div className="grid grid-cols-2 h-screen gap-4 w-full">
        <div className="relative w-full flex flex-row items-center justify-center p-0 m-0">
          <Image
            src="/food-collage-1-transparent.png"
            alt="Fine Dine Cuisine dishes"
            width={400}
            height={800}
            className="h-auto w-full max-w-[350px]"
          />
          <Separator
            orientation="vertical"
            decorative
            className="!w-[2px] !h-[500px] !bg-6E1217 my-20 p-0 mx-0"
          />
          <Image
            src="/food-collage-2-transparent.png"
            alt="Fine Dine Cuisine dishes"
            width={400}
            height={800}
            className="h-auto w-full max-w-[350px]"
          />
        </div>
        <div className="flex flex-col justify-center items-center bg-accent">
          <h1 className="text-5xl md:text-2xl mb-6 text-center flex flex-col items-center justify-center">
            About Us
          </h1>
          <Separator
            orientation="horizontal"
            decorative
            className="!w-[300px] !h-[1px] !bg-6E1217 my-4"
          />
          <Card>
            <CardContent className="flex w-full items-center justify-center text-center">
              <p className="max-w-xs leading-8 text-[#9B1C22] ">
                Welcome to Fine Dine Cuisine, where culinary excellence meets
                exceptional service. Our restaurant is dedicated to providing an
                unforgettable dining experience, combining exquisite flavors,
                elegant ambiance, and attentive hospitality. From our carefully
                crafted menu to our thoughtfully curated wine selection, every
                detail is designed to delight your senses. Join us for a
                memorable journey of taste and sophistication.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default AboutUsPage;
