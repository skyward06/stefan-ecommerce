import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SessionProvider } from "next-auth/react";

import { auth } from "lib/auth";
import { publicSans } from "lib/font";
import { constructMetadata } from "lib/metadata";

import ProgressBar from "components/progress";
import SnackbarProvider from "components/SnackbarProvider";
import ThemeProvider from "theme/theme-provider";

export async function generateMetadata(): Promise<Metadata> {
  return constructMetadata({ title: "Home" });
}

interface Props {
  modal: ReactNode;
  children: ReactNode;
}

export default async function RootLayout({ modal, children }: Props) {
  const session = await auth();

  return (
    <html lang="en">
      <body id="body" className={publicSans.className}>
        <SessionProvider session={session}>
          <ThemeProvider>
            <SnackbarProvider>
              <ProgressBar />

              {children}
              {modal}
            </SnackbarProvider>
          </ThemeProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
