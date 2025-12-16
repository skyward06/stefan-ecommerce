import Link from "next/link";
import Image from "next/image";
import { StyledRoot } from "./styles";

interface Props {
  icon: string;
  name: string;
  slug: string;
  totalProduct: number;
}

export default function CategoryCard({ icon, name, totalProduct, slug }: Props) {
  return (
    <Link href={`/products?category=${slug}`}>
      <StyledRoot>
        <div className="image-wrapper">
          <Image
            fill
            alt={name}
            sizes="(max-width: 600px) 100vw, 25vw"
            loading="lazy"
            src={icon}
          />
        </div>

        <div className="content">
          <h6>{name}</h6>
          <p>
            {totalProduct} {totalProduct === 1 ? "Product" : "Products"}
          </p>
        </div>
      </StyledRoot>
    </Link>
  );
}
