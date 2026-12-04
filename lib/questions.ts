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

// Answers are stored as ", "-joined strings, so no option may contain a comma or semicolon.

const INTERESTS = [
  "Making things", "Fixing things", "Helping people", "Numbers", "Writing",
  "Nature", "Health", "Technology", "Art and design", "Leading a team",
  "Teaching", "Science", "Business", "Law and justice", "Sports and fitness",
  "Food", "Music", "Animals", "Travel", "Finance", "Environment",
  "Gaming", "Security", "Cars and machines", "Building and design",
  "Medicine", "Psychology", "Languages", "History", "Architecture",
  "Fashion", "Film and video", "Photography", "Cooking", "Gardening",
  "Farming", "Aviation", "Space", "Energy", "Data and AI",
  "Robotics", "Mathematics", "Chemistry", "Engineering", "Journalism",
  "Marketing", "Real estate", "Mental health", "Childcare", "Crafts",
];

const WORKDAY = [
  "Solving puzzles on my own",
  "Building something with a team",
  "Talking with and helping people",
  "Working with my hands away from a desk",
  "Creating or designing things",
  "Leading and organising people",
  "Different places or tasks every day",
  "A calm and predictable routine",
  "Fast-paced and full of surprises",
  "Working outdoors",
  "Learning something new daily",
  "Working mostly alone and focused",
  "Meeting new people",
  "Solving people's problems",
  "Hands-on technical work",
  "Planning and organising",
  "Presenting and persuading",
  "Creative brainstorming",
  "Hands-on repair work",
  "Working with data",
  "Writing and editing",
  "Teaching or training others",
  "Caring for people who need help",
  "Negotiating and closing deals",
  "Analysing and fixing problems",
  "Researching and discovering",
  "Managing projects and deadlines",
  "Coaching and mentoring",
  "Working with animals",
  "Working with plants and land",
  "Driving or travelling for work",
  "Working in a lab",
  "Working in a workshop or studio",
  "Working from home",
  "Working in a busy office",
  "Working in a hospital or clinic",
  "Working in a school",
  "Working in a kitchen",
  "Working on a construction site",
  "Working at sea or in the air",
  "Performing on stage",
  "Inspecting and checking quality",
  "Designing systems and processes",
  "Building software",
  "Selling to customers",
  "Protecting and securing things",
  "Handling money and accounts",
  "Organising events",
  "Telling stories visually",
  "Making decisions that matter",
];

const BEYOND_PAY = [
  "Job security", "Remote work", "Flexible hours", "Short commute",
  "Fast growth", "Meaningful work", "Travel", "Low stress",
  "Work-life balance", "Creative freedom", "Learning on the job", "Good benefits",
  "Independence", "Team culture", "Four-day week", "Prestige",
  "Helping others", "Starting my own business",
  "Health insurance", "Paid time off", "Remote-first team", "Mentorship",
  "Clear promotion path", "Stable hours", "Bonuses or stock", "Ethical employer",
  "Variety", "Autonomy to decide", "Friendly colleagues", "Little overtime",
  "Retirement plan", "Parental leave", "Relocation support", "Tuition support",
  "Visa sponsorship", "Part-time option", "Job sharing", "Sabbatical",
  "Wellness perks", "Free meals", "Company car", "Equipment budget",
  "Conference travel", "Diverse workplace", "Small company feel", "Big company stability",
  "Startup energy", "Public service", "Environmental impact", "Recognition and awards",
];

const EDUCATION = [
  "No more school and start working",
  "A short course or certificate",
  "An apprenticeship or trade training",
  "A two-year degree",
  "A four-year degree",
  "A graduate degree",
  "A doctorate",
  "Self-study and online learning",
  "A coding bootcamp",
  "A professional licence or exam",
  "On-the-job training only",
  "A part-time evening course",
  "A weekend course",
  "A one-year diploma",
  "A bachelor's in business",
  "A bachelor's in science",
  "A bachelor's in engineering",
  "A bachelor's in arts",
  "A bachelor's in health",
  "An MBA",
  "A master's in science",
  "A master's in education",
  "A medical degree",
  "A law degree",
  "A nursing qualification",
  "A teaching qualification",
  "An accounting qualification",
  "A pilot or flight licence",
  "A driving or heavy-vehicle licence",
  "An electrician apprenticeship",
  "A plumbing apprenticeship",
  "A culinary programme",
  "A design or art school",
  "A film or media school",
  "A music conservatory",
  "A language course",
  "A project management certificate",
  "A cybersecurity certification",
  "A cloud or IT certification",
  "A data science programme",
  "A real estate licence",
  "A fitness or coaching certificate",
  "A security or police academy",
  "Military training",
  "A co-op or internship programme",
  "A degree abroad",
  "A dual or joint degree",
  "A research fellowship",
  "Micro-credentials",
  "Whatever leads to the best job",
];

const SKILLS = [
  "Communication", "Teamwork", "Leadership", "Problem solving", "Time management",
  "Spreadsheets", "Basic coding", "Python", "JavaScript", "Data analysis",
  "Writing", "Editing", "Public speaking", "Sales", "Customer service",
  "Negotiation", "Project management", "Research", "Teaching", "Mentoring",
  "First aid", "Languages", "Design software", "Drawing", "Photography",
  "Video editing", "Social media", "Marketing", "Bookkeeping", "Budgeting",
  "Cooking", "Driving", "Mechanical repair", "Electrical work", "Carpentry",
  "Gardening", "Fitness coaching", "Counselling", "Listening", "Event planning",
  "Organising", "Typing fast", "Math", "Statistics", "Technical writing",
  "Machine operation", "First responder", "Critical thinking", "Creativity", "Adaptability",
];

const PLACES = [
  "Fully remote", "Anywhere", "Hybrid", "Near home",
  "Toronto", "Vancouver", "Montreal", "Calgary", "Ottawa",
  "New York", "San Francisco", "Los Angeles", "Chicago", "Boston",
  "Seattle", "Austin", "Denver", "Miami", "Washington DC", "Atlanta",
  "London", "Manchester", "Edinburgh", "Dublin", "Berlin",
  "Munich", "Paris", "Amsterdam", "Madrid", "Barcelona",
  "Lisbon", "Zurich", "Stockholm", "Copenhagen", "Dubai",
  "Singapore", "Hong Kong", "Tokyo", "Seoul", "Sydney",
  "Melbourne", "Auckland", "Mumbai", "Bangalore", "Delhi",
  "Lagos", "Nairobi", "Cape Town", "São Paulo", "Mexico City",
];

const ABOUT_ME = [
  "I have young children", "I care for a family member", "I'm a night owl", "I'm an early riser",
  "I prefer working alone", "I love working in teams", "I'm changing careers", "I'm a recent graduate",
  "I have a disability to plan around", "I need visa sponsorship", "I can't relocate", "I'm happy to relocate",
  "I want to start my own business", "I want to work part-time", "I want to work abroad",
  "I dislike public speaking", "I love public speaking", "I dislike sitting all day",
  "I want physical work", "I want a desk job", "I get stressed by deadlines", "I thrive under pressure",
  "I'm shy", "I'm outgoing", "I'm creative", "I'm very analytical", "I'm detail-oriented",
  "I'm a big-picture thinker", "I dislike maths", "I love maths", "I'm bilingual",
  "I'm 40 or older", "I'm under 25", "I have gaps on my CV", "I have student debt",
  "I need to earn quickly", "I can study part-time", "I want to study while working",
  "I'm a military veteran", "I'm new to the country", "I want meaningful work over money",
  "I want money over meaning", "I value stability", "I like risk and variety", "I hate commuting",
  "I like travelling", "I dislike travelling", "I'm passionate about the environment",
  "I'm passionate about technology", "I'm passionate about helping people",
];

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
        options: INTERESTS,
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
        options: WORKDAY,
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
        hint: "Add your own if yours isn't listed.",
        kind: "chips",
        options: BEYOND_PAY,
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
        hint: "Pick one, or choose “Something else” to describe your own.",
        kind: "choice",
        options: EDUCATION,
      },
      {
        id: "skills",
        label: "Skills or experience you already have",
        hint: "Pick any, or add your own. Optional.",
        kind: "chips",
        options: SKILLS,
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
        hint: "Pick any, or add your own city or country.",
        kind: "chips",
        options: PLACES,
      },
      {
        id: "more",
        label: "Anything else we should know?",
        hint: "Pick any that apply, or add your own. Optional.",
        kind: "chips",
        options: ABOUT_ME,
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
    extra: [a.beyond && `Values: ${a.beyond}`, a.skills && `Skills: ${a.skills}`, a.more && `About me: ${a.more}`]
      .filter(Boolean)
      .join(". "),
  };
}

/** A step can be left once it has what the search needs. Only step 1 is required. */
export const canContinue = (stepIndex: number, a: Record<string, string>) =>
  stepIndex !== 0 || Boolean(a.draws || a.flow);
