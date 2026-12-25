import { Flow, ProjectPage, projectMetadata } from "@/components/ProjectPage";

export const metadata = projectMetadata("wordle-bot");

export default function WordleBot() {
  return (
    <ProjectPage
      slug="wordle-bot"
      source={
        <a href="https://github.com/musayounus/AWS-Wordle-Stats-Discord-Bot">
          Wordle bot on GitHub
        </a>
      }
    >
      <h2>The problem</h2>
      <p>
        A Discord group plays Wordle every day and wants to know who&apos;s winning. The results
        turn up in three different forms: a daily summary from Wordle&apos;s own app, results that
        players share, and scores typed in by hand. The bot turns all of them into one league.
      </p>
      <Flow
        caption="Reading the same message twice changes nothing, because each score is stored under its player and puzzle."
        rows={[
          {
            steps: [
              "A result is posted",
              "Work out which form it's in",
              "Match the names to players",
              "Store each score once",
              "Update the standings",
            ],
          },
        ]}
      />

      <h2>The bug that got worse every day</h2>
      <p>
        The daily summary is posted just after midnight, in whichever time zone a player happens to
        be. An early version worked out today&apos;s puzzle number from the highest one it had
        stored. One wrong number made the next one wrong too, and the bot ended up five days ahead
        of the real game.
      </p>
      <p>
        Now the number comes from the date the game was played, never from the last one stored. The
        group&apos;s streak tells a repeated summary from a new day, and a hard limit rejects any
        puzzle that hasn&apos;t happened yet.
      </p>

      <h2>Resetting without deleting</h2>
      <p>
        The standings start fresh every quarter, but no scores are removed. Each season is just a
        range of dates over the same table, so any past month, quarter or year can be brought back
        with one command.
      </p>

      <h2>Running it</h2>
      <ul>
        <li>
          It runs on a small AWS server with PostgreSQL alongside it. The database can&apos;t be
          reached from outside.
        </li>
        <li>
          There are no passwords in the code or on disk. The server fetches them from AWS Secrets
          Manager using its own role.
        </li>
        <li>
          The database is backed up every night. If the bot goes quiet, an alarm emails me.
        </li>
        <li>By mid-September 2026 it had recorded 990 games from 11 players.</li>
      </ul>

      <h2>The trade-off</h2>
      <p>
        Everything runs on one server, so if it goes down the league waits until it&apos;s back.
        For a daily word game, that&apos;s a fair price for keeping the costs low.
      </p>
    </ProjectPage>
  );
}
