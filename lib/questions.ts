import type { Profile } from "./openrouter";

export type FieldKind = "text" | "textarea" | "chips" | "choice" | "salary";

export type Field = {
  id: string;
  label: string;
  hint?: string;
  kind: FieldKind;
  options?: string[];
  placeholder?: string;
};

export type Step = { id: string; title: string; short: string; blurb: string; fields: Field[] };

export const STEPS: Step[] = [
  {
    id: "interests",
    title: "What are you into?",
    short: "Interests",
    blurb: "Pick what fits, then add anything in your own words.",
    fields: [
      {
        id: "draws",
        label: "Pick everything that sounds like you",
        hint: "Add your own if yours isn't listed.",
        kind: "chips",
        options: [
          "Making things", "Fixing things", "Helping people", "Numbers", "Writing",
          "Nature", "Health", "Technology", "Art and design", "Leading a team",
          "Teaching", "Science", "Business", "Law and justice", "Sports and fitness",
          "Food", "Music", "Animals", "Travel", "Finance", "Environment",
          "Gaming", "Security", "Cars and machines", "Building and design",
        ],
      },
      {
        id: "flow",
        label: "What makes hours disappear for you?",
        hint: "Hobbies, school subjects, side projects. Optional.",
        kind: "textarea",
        placeholder: "Sketching, fixing bikes, reading about space…",
      },
    ],
  },
  {
    id: "day",
    title: "What does a good workday look like?",
    short: "Workday",
    blurb: "Pick what fits, or write your own.",
    fields: [
      {
        id: "day",
        label: "A good workday",
        hint: "Pick as many as you like, or add your own.",
        kind: "chips",
        options: [
          "Solving puzzles on my own",
          "Building something with a team",
          "Talking with and helping people",
          "Working with my hands, away from a desk",
          "Creating or designing things",
          "Leading and organising people",
          "Different places or tasks every day",
          "A calm, predictable routine",
          "Fast-paced and full of surprises",
          "Working outdoors",
          "Learning something new daily",
          "Working mostly alone and focused",
        ],
      },
    ],
  },
  {
    id: "money",
    title: "What do you want from the job?",
    short: "Pay",
    blurb: "Set a salary target and pick what else matters.",
    fields: [
      { id: "pay", label: "Yearly salary you'd like to reach", kind: "salary" },
      {
        id: "beyond",
        label: "What else matters?",
        kind: "chips",
        hint: "Add your own if yours isn't listed.",
        options: [
          "Job security", "Remote work", "Flexible hours", "Short commute",
          "Fast growth", "Meaningful work", "Travel", "Low stress",
          "Work-life balance", "Creative freedom", "Learning on the job", "Good benefits",
          "Independence", "Team culture", "Four-day week", "Prestige",
          "Helping others", "Starting my own business",
        ],
      },
    ],
  },
  {
    id: "learning",
    title: "How much more learning are you up for?",
    short: "Learning",
    blurb: "This keeps suggestions realistic.",
    fields: [
      {
        id: "school",
        label: "Education you'd pursue",
        kind: "choice",
        hint: "Pick one, or choose “Something else” to describe your own.",
        options: [
          "None, I want to start working",
          "A short course or certificate",
          "An apprenticeship or trade training",
          "A two-year degree",
          "A four-year degree",
          "A graduate degree",
          "A doctorate",
          "Self-study and online learning",
        ],
      },
      {
        id: "skills",
        label: "Skills or experience you already have",
        hint: "Optional.",
        kind: "textarea",
        placeholder: "Spreadsheets, first aid, Spanish, basic Python…",
      },
    ],
  },
  {
    id: "place",
    title: "Where, and anything else?",
    short: "Place",
    blurb: "Last step. Then pick a model and find your careers.",
    fields: [
      {
        id: "where",
        label: "Where would you like to work?",
        hint: "A city, a country, or “anywhere”.",
        kind: "text",
        placeholder: "Toronto, or fully remote",
      },
      {
        id: "more",
        label: "Anything else we should know?",
        hint: "Optional.",
        kind: "textarea",
        placeholder: "I don't like early mornings. I have two kids.",
      },
    ],
  },
];

export const DEFAULT_PAY = "80000";

export function buildProfile(a: Record<string, string>): Profile {
  return {
    interests: [a.draws, a.flow, a.day].filter(Boolean).join("; "),
    minSalary: a.pay ? `$${Number(a.pay).toLocaleString("en-US")} per year` : "",
    education: a.school ?? "",
    location: a.where ?? "",
    extra: [a.beyond && `Values: ${a.beyond}`, a.skills && `Skills: ${a.skills}`, a.more]
      .filter(Boolean)
      .join(". "),
  };
}

/** A step can be left once it has what the search needs. Only step 1 is required. */
export const canContinue = (stepIndex: number, a: Record<string, string>) =>
  stepIndex !== 0 || Boolean(a.draws || a.flow);
