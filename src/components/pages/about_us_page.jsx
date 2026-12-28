import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import styles from "@/styles/aboutus.module.css";

function AboutUsPage() {
  return (
    <div id="AboutUsPage" className={styles.aboutus_galary}>
      <div className="grid grid-cols-2 h-screen gap-4 w-full">
        <div className="relative w-full flex flex-row items-center justify-center p-0 m-0">
          <Image
            src="/food-collage-1-transparent.png"
            alt="Fine Dine Cuisine dishes"
            width={200}
            height={800}
            className="h-auto w-full max-w-[350px] rounded-xl transition-all duration-500 ease-out hover:-translate-y-2 hover:scale-[1.02]"
          />
          <Separator
            orientation="vertical"
            decorative
            className="!w-[2px] !h-[500px] !bg-6E1217 my-20 p-0 mx-0"
          />
          <Image
            src="/food-collage-2-transparent.png"
            alt="Fine Dine Cuisine dishes"
            width={200}
            height={800}
            className="h-auto w-full max-w-[350px] rounded-xl transition-all duration-500 ease-out hover:-translate-y-2 hover:scale-[1.02]"
          />
        </div>
        <div className={styles.aboutus}>
          <h1 className=" text-white text-5xl md:text-2xl mb-6 text-center flex flex-col items-center justify-center">
            About Us
          </h1>
          <Separator
            orientation="horizontal"
            decorative
            className="!w-[200px] !h-[1px] !bg-white mb-8"
          />
          <Card className="mb-8 bg-white/15 backdrop-blur-[15px] border border-white/20 rounded-[15px] shadow-lg shadow-black/30">
            <CardContent className="flex w-full items-center justify-center text-center">
              <p className="max-w-xs leading-8 text-[white] ">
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
