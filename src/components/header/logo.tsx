import Link from "next/link";
import LazyImage from "components/LazyImage";
import FlexBox from "components/flex-box/flex-box";
import { getGeneralSetting } from "services/settings";

export async function Logo() {
  const { logo, siteName } = await getGeneralSetting();

  return (
    <FlexBox minWidth={100} alignItems="center">
      <Link href="/">
        {logo ? (
          <LazyImage src={logo} alt={siteName || "Site Logo"} width={105} height={50} />
        ) : (
          <span>LOGO</span>
        )}
      </Link>
    </FlexBox>
  );
}
