import CompanyDescription from "@/features/home/CompanyDescription";
import InitialView from "@/features/home/InitialView";
import OurServices from "@/features/home/OurServices";
import DrivenResults from "@/features/home/DrivenResults";
import OurWorks from "./components/our-works";
import WhyChooseUs from "../about-us/components/why-choosen-us";
import OurApproach from "@/features/home/OurApproach";
import Space from "@/lib/ui/space";
import FormContainer from "./components/FormContaier";
import Modal from "@/lib/ui/modal/Modal";
import Brands from "../about-us/components/brands";
import Whatsapppage from "../about-us/components/Whatsapppage";
import FrequentlyAskedQuestions from "./components/FrequentlyAskedQuestions";
import { createPageMetadata } from "@/lib/seo/metadata";


export const metadata = createPageMetadata({
  title: "Digital Marketing Agency in Bangalore",
  description:
    "Heireach Media helps Bangalore businesses grow with SEO, PPC, social media marketing, web development, and branding services.",
  path: "/",
});

export default function Home() {
  return (
    <div className="w-[100%] overflow-x-clip">
      <main className="">
        <InitialView />
        <CompanyDescription />
        <OurServices />
        {/* <DrivenResults /> */}
        <Space className="h-20" />
        <OurApproach />
        <Space className="h-20" />
        <WhyChooseUs />
        <Whatsapppage />
        <Brands />
        <OurWorks />
        <FrequentlyAskedQuestions />
        <FormContainer />
      </main>
      <Modal />
    </div>
  );
}
