import Hero from "@/components/Hero";
import ProductHero from "@/components/ProductHero";
import BoardHero from "@/components/BoardHero";
import CompositeHero from "@/components/CompositeHero";
import ServicesDeck from "@/components/ServicesDeck";
import TextSection from "@/components/TextSection";
import ProcessList from "@/components/ProcessList";
import SplitSection from "@/components/SplitSection";
import Faq from "@/components/Faq";
import {
  meta,
  hero,
  boardHero,
  compositeHero,
  intro,
  stepper,
  deployFast,
  callout,
  realtime,
  faq,
} from "@/content/product";
import { services } from "@/content/services-deck";
import { dashboard } from "@/content/dashboard";

export const metadata = meta;

export default function ProductPage() {
  return (
    <>
      {/* Hero candidates — swap by moving the comments; exactly ONE mounts.
          All share content/dashboard.js. Hero = the live page's layout
          (tag / headline / aside / button, same type scale) with the board
          in the media slot where the image was. */}
      <Hero content={hero} board={dashboard} />
      {/* <ProductHero content={hero} board={dashboard} /> */}
      {/* <BoardHero content={boardHero} board={dashboard} /> */}
      {/* <CompositeHero content={compositeHero} board={dashboard} /> */}

      <ServicesDeck services={services} />
      {/* <TextSection content={intro} /> */}
      {/* <ProcessList content={stepper} />
      <SplitSection content={deployFast} />
      <TextSection content={callout} />
      <SplitSection content={realtime} /> */}
      <Faq content={faq} />
    </>
  );
}
