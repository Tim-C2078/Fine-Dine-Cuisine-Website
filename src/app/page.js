import Image from "next/image";
import HeroPage from "../components/pages/hero_page";
import MenuPage from "../components/pages/menu_page";
import LocationPage from "../components/pages/location";
import TestimonialsPage from "../components/pages/testimonials_page";
import FooterPage from "../components/pages/footer_page";
import OperatingHoursPage from "../components/pages/operating_hours_page";
import AboutUsPage from "../components/pages/about_us_page";
import ServicesPage from "../components/pages/services_page";

export default function Home() {
  return (
    <>
      <div className="w-full m-0 p-0">
        <HeroPage />
        <ServicesPage />
        <AboutUsPage />
        <MenuPage />
        {/* <LocationPage />
        <TestimonialsPage />
        <OperatingHoursPage />
        <FooterPage /> */}
      </div>
    </>
  );
}
