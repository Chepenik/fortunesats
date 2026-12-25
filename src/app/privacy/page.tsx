import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal-page";
import { CONTACT_EMAIL } from "@/lib/contact";

const title = "Privacy";
const description =
  "What Fortune Sats stores, how long it is kept, and which services receive it. No account, name or email needed.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://fortunesats.com/privacy" },
  openGraph: {
    title: "Privacy | Fortune Sats",
    description,
    url: "https://fortunesats.com/privacy",
    siteName: "Fortune Sats",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/twitter-image"],
    title: "Privacy | Fortune Sats",
    description,
  },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title={title}
      path="/privacy"
      updated="December 24, 2026"
      intro="There are no accounts, and the site never asks for your name or email. It uses a random ID stored in your browser to remember your fortunes. Here is what it keeps."
    >
      <LegalSection title="In your browser">
        <ul>
          <li>
            <strong>Device cookie (fsd).</strong> A random ID that links your browser to your
            collection, streak and leaderboard spot. It is set when you reveal a fortune, send or open a
            gift, check on a paid pack, or save initials. It lasts one year.
          </li>
          <li>
            <strong>Initials cookie (fsi).</strong> Only set if you choose to add initials. It lasts one
            year.
          </li>
          <li>
            <strong>Pack cookie (fsp).</strong> The order number and secret key for a Fortune Pack you
            started. It lasts 90 days, or until the pack is used up.
          </li>
          <li>
            <strong>Local storage.</strong> A copy of your collection and streak, and your pack&apos;s
            order number.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="In our database">
        <ul>
          <li>
            <strong>Collection and streak.</strong> The fortunes you revealed and when, stored under your
            device ID. Kept for one year after the last change.
          </li>
          <li>
            <strong>Leaderboard.</strong> Your display name, fortune count, sats spent, legendary finds,
            streak and last reveal time. There is no set end date.
          </li>
          <li>
            <strong>Payments.</strong> The invoice, amount, status and times. Kept for 30 days after the
            last update for Lightning checkouts, and 90 days for packs. A pack order also holds the
            fortunes opened from it and, if you paid on-chain, the transaction ID and amount received.
          </li>
          <li>
            <strong>Gifts.</strong> The fortune, its status, and the device IDs of the sender and the
            person who opened it. Kept for 30 days after it is created, or 30 days after it is opened.
          </li>
          <li>
            <strong>IP address.</strong> Used to limit how many requests one visitor can make. The
            counter lasts about a minute.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="What other people can see">
        <p>
          The leaderboard and the recent activity feed are public. They show a display name with your
          scores, or with the rarity and time of your latest reveals. The name is made up for you, such as
          Golden-Dragon-A3F1, unless you add initials. They do not show the text of your fortunes.
        </p>
        <p>
          On-chain Bitcoin payments and donations are recorded on the public Bitcoin blockchain, which
          nobody can edit or erase.
        </p>
      </LegalSection>

      <LegalSection title="Services that receive data">
        <ul>
          <li>
            <strong>
              <a href="https://vercel.com/legal/privacy-notice">Vercel</a>
            </strong>{" "}
            hosts the site, so it handles every request, including your IP address. Its Web Analytics tool
            also counts page views and a few actions, such as tapping the pay button or revealing a
            fortune and its rarity.
          </li>
          <li>
            <strong>
              <a href="https://upstash.com/trust/privacy.pdf">Upstash</a>
            </strong>{" "}
            runs the database described above.
          </li>
          <li>
            <strong>
              <a href="https://strike.me/legal/privacy-policy/">Strike</a>
            </strong>{" "}
            creates Lightning invoices and confirms payment. We send it the amount, a short description
            and a reference number.
          </li>
          <li>
            <strong>
              <a href="https://mempool.space/privacy-policy">mempool.space</a>
            </strong>{" "}
            is used to look up on-chain pack payments. Our server sends it the transaction ID you paste
            in.
          </li>
        </ul>
        <p>The site has no ads and no advertising trackers.</p>
      </LegalSection>

      <LegalSection title="Clearing your data">
        <p>
          Clearing cookies and site data in your browser removes the copy on your device. It also cuts
          your link to your collection, leaderboard spot and any unopened pack, and the site has no way to
          restore that link. The database copy stays until the times listed above.
        </p>
        <p>
          To ask about your data or request its removal, email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Include your leaderboard name so we can
          find the right record.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
