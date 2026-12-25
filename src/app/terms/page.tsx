import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/legal-page";
import { config } from "@/lib/config";
import { CONTACT_EMAIL } from "@/lib/contact";

const title = "Terms";
const description =
  "What you get when you pay for a fortune, gift or pack on Fortune Sats, how payment works, and what to do if something goes wrong.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://fortunesats.com/terms" },
  openGraph: {
    title: "Terms | Fortune Sats",
    description,
    url: "https://fortunesats.com/terms",
    siteName: "Fortune Sats",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/twitter-image"],
    title: "Terms | Fortune Sats",
    description,
  },
};

export default function TermsPage() {
  const { fortuneSingle, fortuneGift, fortunePack, packSize } = config.pricing;

  return (
    <LegalPage
      title={title}
      path="/terms"
      updated="December 24, 2026"
      intro="Fortune Sats sells short digital fortunes for Bitcoin. They are for fun, not financial or any other kind of advice. By using the site you agree to the terms below."
    >
      <LegalSection title="What you are buying">
        <ul>
          <li>
            <strong>A fortune</strong> costs {fortuneSingle.toLocaleString()} sats. It is picked at random
            from our collection, so you may get one you have seen before.
          </li>
          <li>
            <strong>A gift</strong> costs {fortuneGift.toLocaleString()} sats. You get a link to a sealed
            fortune. It can be opened once, within 30 days.
          </li>
          <li>
            <strong>A Fortune Pack</strong> costs {fortunePack.toLocaleString()} sats for{" "}
            {packSize.toLocaleString()} fortunes that you open one at a time. If you pay on-chain, 1 to 999
            sats are added so we can tell orders apart. The exact amount is shown before you pay.
          </li>
        </ul>
        <p>Your wallet or the Bitcoin network may charge its own fee on top.</p>
      </LegalSection>

      <LegalSection title="How payment works">
        <p>
          Lightning invoices are created by Strike. Your fortune, gift or pack unlocks once Strike reports
          the invoice as paid.
        </p>
        <p>
          Packs can also be paid for on-chain. Send the full amount shown to the address on screen, then
          paste in your transaction ID. The site checks it with mempool.space. A payment below the amount
          shown will not unlock the pack.
        </p>
        <p>
          Bitcoin payments cannot be reversed, and the site has no automatic refund feature. If you paid and
          did not get what you paid for, email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with the time, the amount and the invoice or
          transaction ID.
        </p>
      </LegalSection>

      <LegalSection title="Keeping your fortunes">
        <p>
          There are no accounts. Your collection and any unopened pack are tied to the browser you used, by
          cookies. If you clear them or switch browsers, the site cannot reconnect you. Open a pack within
          90 days, because its cookie ends then.
        </p>
        <p>
          The <Link href="/privacy">privacy page</Link> lists what is stored and for how long.
        </p>
      </LegalSection>

      <LegalSection title="Donations">
        <p>
          Bitcoin sent through the Fund page is a donation. It does not buy fortunes or anything else.
        </p>
      </LegalSection>

      <LegalSection title="Fair use">
        <p>
          Do not try to get paid fortunes without paying, overload the site, or interfere with other people
          using it. Requests are rate limited, and some initials are blocked from the leaderboard.
        </p>
      </LegalSection>

      <LegalSection title="Content and code">
        <p>
          Many fortunes are quotes credited to the people who said them. The site&apos;s code is{" "}
          <a href="https://github.com/Chepenik/fortunesats">open source</a> under the MIT license.
        </p>
      </LegalSection>

      <LegalSection title="Availability and changes">
        <p>
          The site is provided as is. Features and prices may change, and parts of the site may be
          unavailable at times. If these terms change, the date at the top will change too.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
