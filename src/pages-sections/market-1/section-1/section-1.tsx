import Container from "@mui/material/Container";
import { Carousel } from "components/carousel";
import { CarouselCard1 } from "components/carousel-cards";
import { parseJson } from "lib/helpers";
import { SETTINGS } from "utils/constants";
import { getSetting } from "services/settings";

interface HeroItem {
  id: string;
  link: string;
  title: string;
  image: string;
  description: string;
}

export default async function Section1() {
  const settings = await getSetting(SETTINGS.hero);
  if (!settings) return null;

  const heroItems = parseJson<HeroItem[]>(settings?.value || "[]");

  return (
    <div className="bg-white mb-4">
      <Container className="pt-2 pb-2">
        <Carousel slidesToShow={1} arrows={false} dots autoplay>
          {heroItems.map((item, ind) => (
            <CarouselCard1
              key={item.id + ind}
              buttonText="Shop Now"
              title={item.title}
              imgUrl={item.image}
              buttonLink={item.link}
              description={item.description}
            />
          ))}
        </Carousel>
      </Container>
    </div>
  );
}
