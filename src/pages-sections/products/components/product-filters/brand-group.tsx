"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Fragment, useCallback, useMemo, useState } from "react";
import Collapse from "@mui/material/Collapse";
import Typography from "@mui/material/Typography";

import { AccordionHeader } from "components/accordion";

interface GroupByCategory {
  id: string;
  name: string;
  brands: Array<{ name: string; slug: string }>;
}

export default function BrandGroup({ brandGroup }: { brandGroup: GroupByCategory }) {
  const { brands, name, id } = brandGroup;

  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialCollapsed = useMemo(() => {
    const brand = searchParams.get("brand");
    return brand ? brands.some(({ slug }) => brand === slug) : false;
  }, [brands, searchParams]);

  const [collapsed, setCollapsed] = useState(initialCollapsed);

  const optionUrl = useCallback(
    (slug: string) => {
      const params = new URLSearchParams(searchParams);
      params.set("brand", slug);
      return `${pathname}?${params.toString()}`;
    },
    [pathname, searchParams]
  );

  const handleToggle = useCallback(() => {
    setCollapsed((state) => !state);
  }, []);

  return (
    <Fragment>
      <AccordionHeader
        open={collapsed}
        color={collapsed ? "primary.main" : "grey.600"}
        padding=".5rem 0 !important"
        onClick={handleToggle}
        aria-expanded={collapsed}
        aria-controls={`brand-group-${id}`}
      >
        <Typography component="span">{name}</Typography>
      </AccordionHeader>

      <Collapse
        in={collapsed}
        role="region"
        id={`brand-group-${id}`}
        aria-labelledby={`brand-group-${id}-header`}
      >
        {brands.map(({ name, slug }) => (
          <Link key={name} href={optionUrl(slug)} scroll={false}>
            <Typography
              variant="body1"
              key={name}
              sx={{
                py: 0.75,
                pl: ".75rem",
                color: searchParams.get("brand") === slug ? "primary.main" : "grey.600"
              }}
            >
              {name}
            </Typography>
          </Link>
        ))}
      </Collapse>
    </Fragment>
  );
}
