import Link from "next/link";
import Image from "next/image";

import { Wrapper } from "./styles";
import { parseJson } from "lib/helpers";
import { BannerSetting } from "models/Setting.model";

interface Props {
  value: string;
}

export default function CardTwo({ value }: Props) {
  if (!value) return null;

  const values = parseJson<BannerSetting>(value);

  return (
    <Link href={values.linkText || "#"}>
      <Wrapper>
        <Image
          fill
          priority
          alt={values.title}
          src={values.image}
          sizes="(min-width: 768px) 50vw, 100vw"
          placeholder="blur"
          blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMzk2IDUwMCI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhpZ2h0PSIxMDAlIiBmaWxsPSIjZjVmNWY1Ii8+PC9zdmc+"
        />

        <div className="content">
          <small className="badge">{values.title}</small>
          <h2 className="title">{values.description}</h2>
        </div>
      </Wrapper>
    </Link>
  );
}
