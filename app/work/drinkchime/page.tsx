import { Flow, ProjectPage, projectMetadata } from "@/components/ProjectPage";

export const metadata = projectMetadata("drinkchime");

export default function DrinkChime() {
  return (
    <ProjectPage
      slug="drinkchime"
      source={
        <>
          Private. There&apos;s a{" "}
          <a href="https://github.com/musayounus/DrinkChime-showcase">showcase on GitHub</a>, and
          I&apos;m happy to walk you through the source.
        </>
      }
    >
      <h2>The problem</h2>
      <p>
        A reminder that rings every hour is easy to ignore, because it rings whether or not
        you&apos;ve been drinking. I wanted one that only speaks up when it has a reason to.
      </p>
      <p>
        DrinkChime compares what you&apos;ve had with where you should be at this point in your
        day. Every drink you log pushes the next reminder later. Stay on pace and it never rings.
      </p>

      <h2>The decision that mattered most</h2>
      <p>
        Plenty of things can change your next reminder: a drink, a setting, a home-screen widget,
        an answer on the alarm, a restart. If each of them set and cancelled its own alarms, they
        would soon disagree. So only one part of the app is allowed to schedule anything.
      </p>
      <Flow
        caption="What happens each time you log a drink. Running it twice in a row changes nothing."
        rows={[
          {
            steps: [
              "You log a drink",
              "It plans the rest of today and tomorrow as if you won't drink again",
              "It compares that plan with the reminders already set",
              "It changes only what's different",
            ],
          },
        ]}
      />

      <h2>Making a phone actually ring</h2>
      <p>
        On Android, a notification you miss turns into a full-screen alarm over the lock screen,
        with sound that gets louder. React Native doesn&apos;t do that by itself, so I wrote the
        alarm as a native module in Kotlin.
      </p>
      <p>
        You can answer it with the app closed. The answer goes into a small inbox, and the same
        TypeScript code picks it up from there. That way only one side ever writes to the database.
      </p>

      <h2>Arabic as well as English</h2>
      <p>
        The app has 706 pieces of text in each language. The Arabic version runs right to left,
        with Arabic plural rules and Arabic-Indic digits.
      </p>

      <h2>How I know it works</h2>
      <ul>
        <li>
          183 automated tests, 143 of them on the pace logic. Time is passed in as a value, so odd
          cases like a day that crosses midnight are ordinary tests.
        </li>
        <li>One test fails if the Kotlin and TypeScript sides stop agreeing on a shared value.</li>
        <li>
          I timed it on two years of history, 5,840 drinks. Working out streaks dropped from 16 to 6
          milliseconds, and badges from 36 to 15.
        </li>
      </ul>

      <h2>Where it stops</h2>
      <p>
        The full-screen alarm is Android only. On iPhone, every reminder is a notification. There
        are no accounts and no server, so your drinks stay on your phone.
      </p>
    </ProjectPage>
  );
}
