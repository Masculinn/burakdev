import { navigateWithTransition } from "@/lib/view-transition";
import NextLink, { type LinkProps } from "next/link";
import { useRouter } from "next/router";
import { type AnchorHTMLAttributes, forwardRef, type MouseEvent } from "react";

type TransitionLinkProps = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps | "href">;

function isBypassClick(event: MouseEvent<HTMLAnchorElement>) {
  return (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  );
}

export const TransitionLink = forwardRef<
  HTMLAnchorElement,
  TransitionLinkProps
>(function TransitionLink(
  { href, as, replace, scroll, shallow, locale, onClick, children, ...rest },
  ref,
) {
  const router = useRouter();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    const link = event.currentTarget;
    if (
      isBypassClick(event) ||
      (link.target && link.target !== "_self") ||
      link.hasAttribute("download") ||
      link.origin !== window.location.origin ||
      link.pathname === window.location.pathname
    ) {
      return;
    }

    event.preventDefault();
    const destination = link.pathname + link.search;
    const prefetchHref = typeof href === "string" ? href : destination;
    const options = { scroll, shallow, locale };
    const navigate = () =>
      replace
        ? router.replace(href, as, options)
        : router.push(href, as, options);

    void navigateWithTransition(
      link.pathname,
      () =>
        router.prefetch(prefetchHref, destination, { locale, priority: true }),
      navigate,
    ).catch((error: unknown) => console.error("Page navigation failed", error));
  };

  return (
    <NextLink
      ref={ref}
      href={href}
      as={as}
      replace={replace}
      scroll={scroll}
      shallow={shallow}
      locale={locale}
      onClick={handleClick}
      {...rest}
    >
      {children}
    </NextLink>
  );
});
