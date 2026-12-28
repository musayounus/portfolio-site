import Image from "next/image";
import { Flow, ProjectPage, projectMetadata } from "@/components/ProjectPage";
import arabic from "@/public/work/makhzan-arabic.png";

export const metadata = projectMetadata("makhzan");

export default function Makhzan() {
  return (
    <ProjectPage
      slug="makhzan"
      source="Private, because it's being built for a real business. I'm happy to talk through how it works."
    >
      <h2>The problem</h2>
      <p>
        A rug shop can&apos;t just count how many it has of each product. Two rugs can share a
        design and a barcode and still be separate pieces, each with its own history. Makhzan,
        Arabic for storeroom, follows every rug by its own ID from delivery to sale.
      </p>
      <p>
        Counting is done on phones, several at once, and any of them can lose signal partway
        through. The numbers still have to add up at the end.
      </p>

      <h2>The decision that mattered most</h2>
      <p>
        A phone never says &ldquo;saved&rdquo; until the scan is stored in its own database. Each
        scan gets a unique ID. If the connection drops halfway and the phone sends it again, the
        server recognises the ID and gives the same answer instead of counting the rug twice.
      </p>
      <Flow
        caption="The path of one scan. The phone can stop after the second step and carry on hours later."
        rows={[
          {
            steps: [
              "Scan a rug and confirm it",
              "Save it on the phone",
              "Send it when there's signal",
              "The server checks it",
              "Counted, or sent to a person to review",
            ],
          },
        ]}
      />

      <h2>When two phones disagree</h2>
      <p>
        The simple answer is to let the latest change win. For stock, that quietly hides mistakes.
        Here the server accepts the first valid change and keeps the other one visible for a
        manager to settle against the actual rug.
      </p>
      <p>
        Scanning works the same way. Supplier tags often carry one code for the design and another
        for the individual rug. The app can suggest which is which, but a person confirms every
        piece.
      </p>

      <h2>What it does today</h2>
      <ul>
        <li>
          Reads barcodes, QR codes and printed labels, with typing as a fallback. Work that
          hasn&apos;t been sent yet stays encrypted on the phone.
        </li>
        <li>
          Records sales, returns, deliveries and transfers between branches, with a signed check
          every day.
        </li>
        <li>
          Gives admins, managers and employees different permissions. Admins and managers also need
          an authenticator app to sign in.
        </li>
        <li>Makes printable stickers, keeps rug photos, and exports to Excel and CSV.</li>
      </ul>

      <h2>Two languages, one screen</h2>
      <p>
        The app and the dashboard work in English and Arabic, and the whole layout flips with the
        language.
      </p>
      <Image
        src={arabic}
        alt="The inventory page in Arabic, laid out right to left"
        sizes="(max-width: 47rem) 90vw, 62ch"
        style={{ marginTop: "1.5rem" }}
      />

      <h2>How I know it works</h2>
      <ul>
        <li>
          In one test, ten rugs are scanned offline, arrive in reverse order, lose a reply on the
          way and clash with a second phone. The count still comes out right.
        </li>
        <li>
          More than 120 automated tests cover the shared rules, the phone app and the database.
        </li>
        <li>After the opening count is locked, adding or removing a rug takes two people.</li>
      </ul>

      <h2>What&apos;s left</h2>
      <p>
        Makhzan is still in development. Before a shop can rely on it, it needs full trials on
        iPhones, Android phones and a label printer. Everything shown here is made-up data.
      </p>
    </ProjectPage>
  );
}
