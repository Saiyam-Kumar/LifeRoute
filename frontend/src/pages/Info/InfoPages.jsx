import { Link } from "react-router-dom";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import Features from "../../components/landing/Features";
import HowItWorks from "../../components/landing/HowItWorks";
import Team from "../../components/landing/Team";
import { TEAM } from "../../constants/team";

const UPDATED = "27 December 2026";

function Shell({ children }) {
  return (
    <div className="min-h-screen bg-app text-white">
      <Navbar />
      <main className="pt-[72px]">{children}</main>
      <Footer />
    </div>
  );
}

function TextPage({ title, intro, sections, dated = false, children }) {
  return (
    <Shell>
      <article className="mx-auto max-w-2xl px-6 py-12 md:py-20">
        <h1 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">{title}</h1>
        {dated && <p className="mt-2 text-sm text-white/45">Last updated {UPDATED}</p>}
        <p className="mt-5 leading-8 text-white/70">{intro}</p>

        {sections.map(([heading, points]) => (
          <section key={heading} className="mt-9">
            <h2 className="font-display text-lg font-semibold">{heading}</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-white/65">
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>
        ))}

        {children}
      </article>
    </Shell>
  );
}

export const FeaturesPage = () => (
  <Shell>
    <Features />
  </Shell>
);

export const HowItWorksPage = () => (
  <Shell>
    <HowItWorks />
  </Shell>
);

export const TeamPage = () => (
  <Shell>
    <Team />
  </Shell>
);

export const About = () => (
  <TextPage
    title="About LifeRoute"
    intro="The nearest hospital is not always the one that can treat you. LifeRoute helps find a hospital that has what the patient needs and is still reasonably close."
    sections={[
      [
        "What it does",
        [
          "Takes a short emergency assessment and estimates how urgent it is (KTAS level).",
          "Works out which resources may be needed, such as ICU support or a specialist.",
          "Compares hospitals by those resources, availability, distance and travel time.",
          "Lets hospitals keep their own capacity up to date through the Hospital Portal.",
        ],
      ],
      [
        "What it does not do",
        ["It does not diagnose or treat, and it does not send an ambulance. In an emergency, call 112."],
      ],
    ]}
  />
);

export const Contact = () => (
  <TextPage
    title="Contact"
    intro="For an emergency, call 112. This page is for questions, problems and feedback about LifeRoute, and is not monitored for emergencies."
    sections={[]}
  >
    <div className="mt-8 space-y-4">
      {TEAM.map((person) => (
        <div key={person.name} className="rounded-2xl border border-white/10 bg-card p-5">
          <h2 className="font-semibold">{person.name}</h2>
          <div className="mt-2 flex gap-5 text-sm text-route">
            <a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={person.github} target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
      ))}
    </div>
    <p className="mt-6 leading-7 text-white/60">
      To report a bug, open an{" "}
      <a className="text-route underline" href="https://github.com/Saiyam-Kumar/LifeRoute/issues" target="_blank" rel="noreferrer">
        issue on GitHub
      </a>
      . Issues are public, so do not include personal or medical details.
    </p>
  </TextPage>
);

export const Privacy = () => (
  <TextPage
    dated
    title="Privacy"
    intro="This page explains what LifeRoute collects, why, and who else handles it."
    sections={[
      [
        "What we collect",
        [
          "Account details: your email address. Sign-in and passwords are handled by Google Firebase.",
          "Assessment answers you enter, and your location when you allow it.",
          "Hospital accounts: the hospital’s name, contact details, location and capacity.",
        ],
      ],
      [
        "What we keep",
        [
          "Your account email.",
          "The latest result of your assessment: urgency level, category, likely resources and the reasons for them, the recommended hospital, distance and travel time.",
        ],
      ],
      [
        "Who else handles it",
        [
          "Google Firebase (sign-in and database), Vercel (website) and Render (server).",
          "OpenRouteService receives your coordinates and hospital coordinates to calculate routes.",
          "Google Maps receives the destination if you choose to open directions.",
        ],
      ],
      [
        "Your choices",
        [
          "You can refuse location access in your browser, but the assessment needs it to recommend a hospital.",
          "To ask for your data to be deleted, message the team through the Contact page.",
        ],
      ],
    ]}
  />
);

export const Terms = () => (
  <TextPage
    dated
    title="Terms of use"
    intro="By using LifeRoute you agree to the points below."
    sections={[
      [
        "Not medical advice",
        [
          "LifeRoute offers a suggestion about where to go. It is not a diagnosis or treatment and does not replace a doctor or emergency services.",
          "In a life-threatening emergency, call 112 first. Do not wait for the app.",
        ],
      ],
      [
        "Accuracy",
        [
          "Urgency levels and resource predictions are automated estimates and can be wrong.",
          "Hospital capacity depends on what each hospital reports and may be out of date. Travel times are estimates.",
          "Confirm with the hospital when you can.",
        ],
      ],
      [
        "Your responsibilities",
        [
          "Give accurate information and keep your sign-in details private.",
          "Hospital accounts must be used only by authorised staff and kept up to date.",
          "Do not misuse or disrupt the service.",
        ],
      ],
      ["Availability", ["The service is provided as it is and may be slow, changed or unavailable at times."]],
    ]}
  />
);

export const DataUse = () => (
  <TextPage
    dated
    title="Data use"
    intro="How the information you give is used to produce a recommendation."
    sections={[
      [
        "From assessment to recommendation",
        [
          "Your answers are used to estimate urgency and the resources that may be needed.",
          "Your location is used to work out distance and travel time to hospitals.",
          "The result is saved to your account so its progress can be shown.",
        ],
      ],
      [
        "Stored on your device",
        [
          "Your light or dark view choice and your sign-in session.",
          "App files, so the screens can open with a weak connection. Hospital data is not saved for offline use.",
        ],
      ],
    ]}
  >
    <p className="mt-9 text-white/65">
      See also our <Link className="text-route underline" to="/privacy">Privacy page</Link>.
    </p>
  </TextPage>
);
