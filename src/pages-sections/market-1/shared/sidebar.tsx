import Link from "next/link";
import Image from "next/image";
import Typography from "@mui/material/Typography";
import { StyledCard } from "./styles";

interface Brand {
  id: string;
  name: string;
  slug: string;
  logo: string | null;
}

export default function Sidebar({ brands }: { brands: Brand[] }) {
  return (
    <StyledCard>
      {brands.map((brand) => (
        <Link key={brand.id} href={`/products?brand=${brand.slug}`}>
          <div className="brand-item">
            {brand.logo && (
              <div className="img-wrapper">
                <Image
                  fill
                  alt={brand.name}
                  src={brand.logo}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
            )}

            <Typography
              noWrap
              variant="body1"
              fontWeight={600}
              textTransform="capitalize"
            >
              {brand.name}
            </Typography>
          </div>
        </Link>
      ))}
    </StyledCard>
  );
}
