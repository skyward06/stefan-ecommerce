// Comment this line if don't want to use market-1 demo
import { MarketOnePageView } from "pages-sections/market-1/page-view";

// Uncomment this line if want to use gadget-1 demo
import { GadgetOnePageView } from "pages-sections/gadget-1/page-view";

import { getGeneralSetting } from "services/settings";

export async function generateMetadata() {
  const setting = await getGeneralSetting();

  return {
    title: setting?.homepageTitle,
    keywords: setting?.homepageKeywords,
    description: setting?.homepageDescription,
    openGraph: {
      title: setting?.homepageTitle,
      images: setting?.openGraphImage,
      description: setting?.homepageDescription
    }
  };
}

export default function Home() {
  // Comment this line if don't want to use market-1 demo
  // return <MarketOnePageView />;

  // // Uncomment this line if want to use gadget-1 demo
  return <GadgetOnePageView />;
}
