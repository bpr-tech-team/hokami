import type { Locale } from "next-intl";
import { cva, type VariantProps } from "class-variance-authority";
import { Menu } from "@base-ui/react/menu";
import { MonoText } from "@/components/typography/mono-text";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { languages } from "@/i18n/languages";
import { Link } from "@/i18n/navigation";
import { getJobLanguageHref } from "@/lib/jobs/urls";
import { cn } from "@/lib/utils";
import { useJobLanguages } from "./job-language-provider";

const switchVariants = cva("flex", {
  variants: {
    variant: {
      header: "shrink-0 items-center",
      footer: "-my-2.5 flex-wrap justify-center",
    },
  },
  defaultVariants: { variant: "header" },
});

const linkVariants = cva("inline-flex min-h-11 items-center justify-center", {
  variants: {
    variant: {
      header:
        "relative px-2 font-mono text-xs leading-body tracking-label text-text-secondary after:absolute after:right-2 after:bottom-2 after:left-2 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand-identity after:transition-transform after:duration-250 after:content-[''] hover:text-text-primary hover:after:scale-x-100 aria-current:text-text-primary aria-current:after:right-0 aria-current:after:scale-x-100 aria-current:after:bg-text-accent",
      footer:
        "min-w-11 underline-offset-2 hover:underline aria-current:underline",
    },
  },
  defaultVariants: { variant: "header" },
});

export type LanguageSwitchProps = {
  locale: Locale;
  label: string;
} & (
  | (VariantProps<typeof switchVariants> & { onNavigate?: () => void })
  | {
      variant: "dropdown";
      open: boolean;
      onOpenChange: (open: boolean) => void;
    }
);

export function LanguageSwitch({
  href,
  ...props
}: LanguageSwitchProps & { href: string }) {
  const { locale, label } = props;
  const jobs = useJobLanguages();
  const options = languages.map((language) => {
    const current = language.locale === locale;
    return {
      code: language.code,
      current,
      link: {
        href: getJobLanguageHref(href, language.locale, jobs),
        locale: language.locale,
        lang: language.locale,
        hrefLang: language.locale,
        "aria-label": language.name,
        "aria-current": current ? ("true" as const) : undefined,
      },
    };
  });

  if (props.variant === "dropdown") {
    const currentCode =
      options.find((option) => option.current)?.code ?? locale.toUpperCase();

    return (
      <DropdownMenu
        modal={false}
        open={props.open}
        onOpenChange={props.onOpenChange}
      >
        <DropdownMenuTrigger
          aria-label={`${label}, ${currentCode}`}
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              className="w-auto min-w-11 pr-1 pl-2 ui-enabled:hover:bg-transparent ui-enabled:hover:text-text-primary"
            />
          }
        >
          <span className="inline-flex items-center gap-1">
            <MonoText as="span" tone={null}>
              {currentCode}
            </MonoText>
            <span
              aria-hidden="true"
              className="size-4 shrink-0 bg-[url('/images/header/language-chevron.svg')] bg-center bg-no-repeat transition-transform group-data-popup-open/button:rotate-180"
            />
          </span>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          aria-label={label}
          align="end"
          sideOffset={8}
          className="w-18 min-w-18 border border-border-subtle bg-surface-default shadow-[0_2px_6px_rgb(from_var(--color-text-primary)_r_g_b/6%),0_8px_24px_-4px_rgb(from_var(--color-text-primary)_r_g_b/12%)] ring-0 xl:hidden"
        >
          {options.map(({ code, current, link }) => (
            <Menu.LinkItem
              key={link.locale}
              label={link["aria-label"]}
              closeOnClick
              className={cn(
                linkVariants({ variant: "header" }),
                "h-11 w-full cursor-pointer focus-visible:-outline-offset-2 data-highlighted:text-text-primary data-highlighted:after:scale-x-100",
              )}
              render={
                <Link
                  {...link}
                  onNavigate={
                    current ? (event) => event.preventDefault() : undefined
                  }
                />
              }
            >
              <MonoText as="span" tone={null}>
                {code}
              </MonoText>
            </Menu.LinkItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  const { variant, onNavigate } = props;
  return (
    <nav
      data-slot="language-switch"
      className={switchVariants({ variant })}
      aria-label={label}
    >
      {options.map(({ code, link }) => (
        <Link
          key={link.locale}
          {...link}
          className={linkVariants({ variant })}
          onClick={onNavigate}
        >
          {code}
        </Link>
      ))}
    </nav>
  );
}
