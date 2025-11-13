import Link from "next/link";
import Button from "@mui/material/Button";

import LazyImage from "components/LazyImage";
import { BannerWrapper } from "./styles";

import { parseJson } from "lib/helpers";
import { BANNER_KEYS } from "utils/constants";
import { getSetting } from "services/settings";
import { BannerSetting } from "models/Setting.model";

export default async function BannerTwo() {
  const setting = await getSetting(BANNER_KEYS.widgetBanner2);
  if (!setting) return null;

  const values = parseJson<BannerSetting>(setting.value);
  if (Object.keys(values).length === 0) return null;

  return (
    <BannerWrapper>
      <LazyImage
        width={675}
        height={675}
        alt={values.title}
        className="banner-img"
        src={values.image}
        priority={true}
        sizes="100vw"
        placeholder="blur"
        blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMzk2IDUwMCI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhpZ2h0PSIxMDAlIiBmaWxsPSIjZjVmNWY1Ii8+PC9zdmc+"
      />

      <div className="ban-content">
        <h2 className="title">{values.title}</h2>

        <Link href={values.link}>
          <Button variant="contained" size="large" color="warning">
            {values.linkText}
          </Button>
        </Link>
      </div>
    </BannerWrapper>
  );
}
