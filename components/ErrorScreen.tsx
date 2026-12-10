"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";

interface ErrorScreenProps {
  /** Big code shown above the title (e.g. "500", "503"). Omit it to show only the title. */
  code?: string;
  /** i18n key prefix under `errors`, e.g. "server" -> errors.serverTitle / serverDescription / serverAlt. */
  messageKey: string;
  /** Illustration shown above the code. Defaults to the generic server error image. */
  image?: string;
  /** Where the link points to. Defaults to the home page. */
  href?: string;
  /** i18n key of the link label. Defaults to common.backToHome. */
  linkKey?: string;
}

/** Full-page error screen shared by all error pages (same look as the 404/500 pages). */
export function ErrorScreen({ code, messageKey, image = "/server_error.svg", href = "/", linkKey = "common.backToHome" }: ErrorScreenProps) {
  const { t } = useTranslation();

  return (
    <div className="min-h-dvh bg-background flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        <Image
          src={image}
          alt={t(`errors.${messageKey}Alt`)}
          width={320}
          height={247}
          className="mx-auto mb-8"
        />
        <h1 className="font-bold mb-3" style={{ color: "#FECC01" }}>
          {code && <span className="text-8xl font-black block">{code}</span>}
          <span className="text-2xl">{t(`errors.${messageKey}Title`)}</span>
        </h1>
        <p className="text-muted-foreground mb-6">
          {t(`errors.${messageKey}Description`)}
        </p>
        <Link href={href} className="text-sm font-medium underline underline-offset-4" style={{ color: "#FECC01" }}>
          {t(linkKey)}
        </Link>
      </div>
    </div>
  );
}
