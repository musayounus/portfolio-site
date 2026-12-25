import { Flow, ProjectPage, projectMetadata } from "@/components/ProjectPage";

const REPO = "https://github.com/musayounus/SmartCart";

export const metadata = projectMetadata("smartcart");

export default function SmartCart() {
  return (
    <ProjectPage slug="smartcart" source={<a href={REPO}>SmartCart on GitHub</a>}>
      <h2>The problem</h2>
      <p>
        Two people reach checkout with the last bag of rice. Both requests read a stock of one,
        both decide that&apos;s enough, and both subtract one. The shop has sold the same bag twice,
        and the stock count still looks normal, so nobody notices until an order can&apos;t be
        filled.
      </p>

      <h2>The decision that mattered most</h2>
      <p>
        I put the protection in the database, inside a single transaction. Checkout reads the
        product rows with <code>SELECT ... FOR UPDATE</code>, which makes any competing checkout
        wait. When its turn comes, it reads the real stock, not the number it would have seen
        earlier.
      </p>
      <Flow
        caption="Two shoppers, one item left. Time runs left to right."
        rows={[
          { who: "First shopper", steps: ["Locks the row", "Reads a stock of 1", "Buys it. Stock is now 0"] },
          { who: "Second shopper", waiting: 2, steps: ["Waits", "Still waiting", "Reads a stock of 0 and is refused"] },
        ]}
      />
      <h2>What I turned down</h2>
      <p>
        A single conditional <code>UPDATE</code> would hold its lock for less time. But checkout
        has to read the price anyway, so that each order keeps what the customer was charged, and
        one locking read keeps the whole rule in one place. The strictest isolation level,{" "}
        <code>SERIALIZABLE</code>, promises more than this needs and means retrying failed
        transactions.
      </p>
      <p>
        Rows are always locked in order of product ID. Without that, two orders holding the same
        two products in opposite order could wait for each other forever. If any item in an order
        is short, the whole order is refused and nothing is taken from stock.
      </p>

      <h2>The bug that passed twelve test runs</h2>
      <p>
        SQLAlchemy remembers objects it has already loaded. If a product had been loaded before the
        lock, checkout could hold the lock correctly and still do its sums with the old stock. I
        had removed the setting that prevents this because I thought it was redundant. The full
        test suite passed twelve times in a row, because Python usually threw the old object away
        before it could do harm.
      </p>
      <p>
        I put the setting back and wrote a test that holds on to the old object on purpose, so the
        bug can&apos;t hide again.
      </p>

      <h2>How I know it works</h2>
      <ul>
        <li>
          82 automated tests run against a real PostgreSQL database. In one, 20 checkouts race for
          a single item.
        </li>
        <li>Taking the lock out makes all four concurrency tests fail, so they do test the lock.</li>
        <li>
          On AWS, with two servers in different data centres sharing one database, 20 shoppers went
          after 8 items. 8 were sold and 12 were refused.
        </li>
        <li>
          No endpoint accepts a price. Totals always come from the database, so a customer
          can&apos;t send their own.
        </li>
      </ul>

      <h2>What I&apos;d change next</h2>
      <p>
        Stock is taken at checkout, not when an item goes in the basket. Holding it for a few
        minutes would be closer to a real shop, and it&apos;s the first thing I&apos;d add. The AWS
        setup is written in Terraform, and I take it down between demos so it costs nothing while
        it&apos;s idle.
      </p>
    </ProjectPage>
  );
}
