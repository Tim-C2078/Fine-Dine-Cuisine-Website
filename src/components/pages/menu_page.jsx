import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import styles from "@/styles/menu.module.css";
import { Button } from "@/components/ui/button";

function MenuPage() {
  return (
    <div
      id="MenuPage"
      className="flex flex-col items-center justify-center w-full h-screen"
    >
      <div className={styles.menu_top}>
        <h1 className="text-white">Our Menu</h1>
        <Separator
          orientation="horizontal"
          decorative
          className="!w-[300px] !h-[1px] !bg-white my-4"
        />
      </div>
      <div className={styles.menu}>
        <Image
          src="/pexels-willians-huerta-2157111846-36430085.jpg"
          alt="Menu image"
          fill
          sizes="100vw"
          className="object-cover"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 z-[5] bg-gradient-to-t from-black/75 via-black/45 to-black/30" />
      </div>
      <div className="absolute grid z-[7] overflow-hidden gap-8 my-8 sm:grid-cols-1 lg:grid-cols-2 lg:gap-12 pb-10">
        <Card className={styles.menu_card}>
          <CardContent className="flex w-full items-center justify-center text-center">
            <p className="max-w-xs leading-8 text-[#9B1C22] ">
              Welcome to Fine Dine Cuisine, where culinary excellence meets
              exceptional service. Our restaurant is dedicated to providing an
              unforgettable dining experience, combining exquisite flavors,
              elegant ambiance, and attentive hospitality. From our carefully
              crafted menu to our thoughtfully curated wine selection, every
              detail is designed to delight your senses. Join us for a memorable
              journey of taste and sophistication.
            </p>
          </CardContent>
        </Card>
        <Card className={styles.menu_card}>
          <CardContent className="flex w-full items-center justify-center text-center">
            <p className="max-w-xs leading-8 text-[#9B1C22] ">
              Welcome to Fine Dine Cuisine, where culinary excellence meets
              exceptional service. Our restaurant is dedicated to providing an
              unforgettable dining experience, combining exquisite flavors,
              elegant ambiance, and attentive hospitality. From our carefully
              crafted menu to our thoughtfully curated wine selection, every
              detail is designed to delight your senses. Join us for a memorable
              journey of taste and sophistication.
            </p>
          </CardContent>
        </Card>
      </div>
      <button className="mt-135 absolute z-[8] bg-transparent border-1 border- text-white px-6 py-3 rounded-full cursor-pointer hover:bg-[#6e1217] transition-colors duration-300 hover:text-[#white]">
        Explore More
      </button>
    </div>
  );
}

export default MenuPage;
