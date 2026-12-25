import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/contact";

const linkClass = "text-gold/60 hover:text-gold/80 underline-offset-4 hover:underline transition-colors";

/** Terms, privacy and contact links for page footers. */
export function LegalLinks() {
  return (
    <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs">
      <Link href="/terms" className={linkClass}>
        Terms
      </Link>
      <Link href="/privacy" className={linkClass}>
        Privacy
      </Link>
      <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
        {CONTACT_EMAIL}
      </a>
    </p>
  );
}
