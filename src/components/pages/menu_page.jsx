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
          <CardContent className="grid gap-8">
            <div className="text-[#9B1C22] grid grid-cols-[auto_1fr_auto] items-center gap-3 w-full">
              <div className="text-left">Acheke Small</div>

              <div className="border-b-2 border-dotted border-[#9B1C22] mt-2"></div>

              <div className="text-right whitespace-nowrap">Ghc 150</div>
            </div>
            <div className="text-[#9B1C22] grid grid-cols-[auto_1fr_auto] items-center gap-3 w-full">
              <div className="text-left">Acheke Large</div>

              <div className="border-b-2 border-dotted border-[#9B1C22] mt-2"></div>

              <div className="text-right whitespace-nowrap">Ghc 220</div>
            </div>
            <div className="text-[#9B1C22] grid grid-cols-[auto_1fr_auto] items-center gap-3 w-full">
              <div className="text-left">Check Check Small</div>

              <div className="border-b-2 border-dotted border-[#9B1C22] mt-2"></div>

              <div className="text-right whitespace-nowrap">Ghc 60</div>
            </div>
            <div className="text-[#9B1C22] grid grid-cols-[auto_1fr_auto] items-center gap-3 w-full">
              <div className="text-left">Banku X Okro stew</div>

              <div className="border-b-2 border-dotted border-[#9B1C22] mt-2"></div>

              <div className="text-right whitespace-nowrap">Ghc 200</div>
            </div>
            <div className="text-[#9B1C22] grid grid-cols-[auto_1fr_auto] items-center gap-3 w-full">
              <div className="text-left">Loaded fries Small</div>

              <div className="border-b-2 border-dotted border-[#9B1C22] mt-2"></div>

              <div className="text-right whitespace-nowrap">Ghc 85</div>
            </div>
            <div className="text-[#9B1C22] grid grid-cols-[auto_1fr_auto] items-center gap-3 w-full">
              <div className="text-left">Loaded fries Large</div>

              <div className="border-b-2 border-dotted border-[#9B1C22] mt-2"></div>

              <div className="text-right whitespace-nowrap">Ghc 150</div>
            </div>
          </CardContent>
        </Card>
        <Card className={styles.menu_card}>
          <CardContent className="grid gap-8">
            <div className="text-[#9B1C22] grid grid-cols-[auto_1fr_auto] items-center gap-3 w-full">
              <div className="text-left">Seafood Medium</div>

              <div className="border-b-2 border-dotted border-[#9B1C22] mt-2"></div>

              <div className="text-right whitespace-nowrap">Ghc 350</div>
            </div>
            <div className="text-[#9B1C22] grid grid-cols-[auto_1fr_auto] items-center gap-3 w-full">
              <div className="text-left">Seafood Large</div>

              <div className="border-b-2 border-dotted border-[#9B1C22] mt-2"></div>

              <div className="text-right whitespace-nowrap">Ghc 500</div>
            </div>
            <div className="text-[#9B1C22] grid grid-cols-[auto_1fr_auto] items-center gap-3 w-full">
              <div className="text-left">Kenkey X Tilapia</div>

              <div className="border-b-2 border-dotted border-[#9B1C22] mt-2"></div>

              <div className="text-right whitespace-nowrap">Ghc 135</div>
            </div>
            <div className="text-[#9B1C22] grid grid-cols-[auto_1fr_auto] items-center gap-3 w-full">
              <div className="text-left">Check Check Large</div>

              <div className="border-b-2 border-dotted border-[#9B1C22] mt-2"></div>

              <div className="text-right whitespace-nowrap">Ghc 100</div>
            </div>
            <div className="text-[#9B1C22] grid grid-cols-[auto_1fr_auto] items-center gap-3 w-full">
              <div className="text-left">Friedrice/ Jollof</div>

              <div className="border-b-2 border-dotted border-[#9B1C22] mt-2"></div>

              <div className="text-right whitespace-nowrap">Ghc 65</div>
            </div>
            <div className="text-[#9B1C22] grid grid-cols-[auto_1fr_auto] items-center gap-3 w-full">
              <div className="text-left">Assorted Friedrice/Jollof</div>

              <div className="border-b-2 border-dotted border-[#9B1C22] mt-2"></div>

              <div className="text-right whitespace-nowrap">Ghc 100</div>
            </div>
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
