import {
  createContext,
  PropsWithChildren,
  useCallback,
  useEffect,
  useMemo,
  useState
} from "react";
import { usePathname, useRouter } from "next/navigation";

interface ContextProps {
  open: boolean;
  handleBack: () => void;
  handleClose: () => void;
}

export const DrawerContext = createContext({} as ContextProps);

export default function DrawerProvider({ children }: PropsWithChildren) {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(pathname === "/cart");

  useEffect(() => {
    setOpen(pathname === "/cart");
  }, [pathname]);

  const handleBack = useCallback(() => {
    setOpen(false);
    router.back();
  }, [router]);

  const handleClose = useCallback(() => {
    setOpen(false);
  }, []);

  const contextValue = useMemo(
    () => ({ open, handleBack, handleClose }),
    [open, handleBack, handleClose]
  );

  return <DrawerContext value={contextValue}>{children}</DrawerContext>;
}
