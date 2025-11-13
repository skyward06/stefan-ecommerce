import Link from "next/link";
import Image from "next/image";

import { Wrapper } from "./styles";
import { parseJson } from "lib/helpers";
import { BannerSetting } from "models/Setting.model";

export default function BannerCard({ value }: { value: string }) {
  const values = parseJson<BannerSetting>(value);
  if (Object.keys(values).length === 0) return null;

  return (
    <Link href={values.link}>
      <Wrapper>
        {values.image && (
          <Image
            fill
            alt={values.title}
            src={values.image}
            sizes="(min-width: 768px) 50vw, 100vw"
            placeholder="blur"
            blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMzk2IDUwMCI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhpZ2h0PSIxMDAlIiBmaWxsPSIjZjVmNWY1Ii8+PC9zdmc+"
          />
        )}

        <div className="content">
          <h2 className="title">{values.title}</h2>
          <p className="body">{values.description}</p>
          <span className="btn">{values.linkText}</span>
        </div>
      </Wrapper>
    </Link>
  );
}
