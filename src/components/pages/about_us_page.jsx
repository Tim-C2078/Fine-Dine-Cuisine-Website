import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import styles from "@/styles/aboutus.module.css";

function AboutUsPage() {
  return (
    <div id="AboutUsPage" className={styles.aboutus_galary}>
      <div className="grid grid-cols-2 h-screen gap-4 w-full">
        <div className="relative w-full flex flex-row items-center justify-center p-0 m-0">
          <video
            controls
            playsInline
            muted
            className="h-[400px] w-full max-w-[500px] object-cover object-center cursor-pointer"
          >
            <source
              src="https://res.cloudinary.com/dzxgikf5f/video/upload/v1798803501/WhatsApp_Video_2026-12-30_at_06.52.16.mp4"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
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
