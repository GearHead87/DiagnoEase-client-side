"use client";

import NextLink from "next/link";
import {
  useParams as useNextParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import {
  createContext,
  type ComponentPropsWithoutRef,
  type ReactNode,
  useContext,
  useEffect,
} from "react";

type LinkProps = Omit<ComponentPropsWithoutRef<typeof NextLink>, "href"> & {
  to: string;
};

export function Link({ to, ...props }: LinkProps) {
  return <NextLink href={to} {...props} />;
}

type NavLinkProps = Omit<LinkProps, "className"> & {
  className?: string | ((state: { isActive: boolean }) => string);
};

export function NavLink({ to, className, ...props }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === to;
  const resolvedClassName =
    typeof className === "function" ? className({ isActive }) : className;

  return <NextLink href={to} className={resolvedClassName} {...props} />;
}

export function useNavigate() {
  const router = useRouter();

  return (to: string, options?: { replace?: boolean }) => {
    if (options?.replace) router.replace(to);
    else router.push(to);
  };
}

export function useLocation() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const next = searchParams.get("next");

  return {
    pathname,
    search: searchParams.toString() ? `?${searchParams.toString()}` : "",
    state: next || null,
  };
}

export function useParams() {
  const params = useNextParams();
  const pathname = usePathname();
  const id = pathname.split("/").filter(Boolean).at(-1);

  return { ...params, id } as Record<string, string | undefined>;
}

type NavigateProps = {
  to: string;
  replace?: boolean | string;
  state?: string | { pathname?: string } | null;
};

export function Navigate({ to, replace, state }: NavigateProps) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const redirectPath =
      typeof state === "string" ? state : state?.pathname || pathname;
    const destination =
      to === "/login" && redirectPath
        ? `${to}?next=${encodeURIComponent(redirectPath)}`
        : to;

    if (replace) router.replace(destination);
    else router.push(destination);
  }, [pathname, replace, router, state, to]);

  return null;
}

const OutletContext = createContext<ReactNode>(null);

export function RouteOutletProvider({ children }: { children: ReactNode }) {
  return (
    <OutletContext.Provider value={children}>{children}</OutletContext.Provider>
  );
}

export function Outlet() {
  return useContext(OutletContext);
}
