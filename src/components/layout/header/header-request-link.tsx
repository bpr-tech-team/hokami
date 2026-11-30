import type { Locale } from "next-intl";
import {
  ButtonLink,
  type ButtonLinkProps,
} from "@/components/ui/button/button-link";
import type { SiteLocation } from "@/hooks/use-site-location";
import { getHeaderAnchorHref } from "./header-links";

type HeaderRequestLinkProps = Omit<ButtonLinkProps, "href"> & {
  locale: Locale;
  location: SiteLocation;
};

export function HeaderRequestLink({
  locale,
  location,
  ...props
}: HeaderRequestLinkProps) {
  return (
    <ButtonLink
      {...props}
      href={getHeaderAnchorHref(
        "/contact#contact-form",
        locale,
        location.pathname,
      )}
    />
  );
}
