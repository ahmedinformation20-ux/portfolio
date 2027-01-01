import type { CSSProperties } from "react";

export type Shot = { src: string; width: number; height: number; alt: string; caption?: string };

export type Project = {
  slug: string;
  title: string;
  kind: string;
  /** One or two sentences, used on the home page card. */
  summary: string;
  /** The first paragraph of the project page. */
  intro: string;
  stack: string[];
  /** "" leaves the code button off. */
  code: string;
  live?: string;
  /** `true` gives it a full card on the home page. The others are listed under "More builds". */
  featured?: boolean;
  /** Colours of the card and the project page, taken from the project itself. `glow` is lent to the ground. `dark` says the background is a dark one. */
  look: { bg: string; fg: string; glow: string; dark: boolean };
  /** A short silent recording of the site, 1280x800. The poster is its first frame. */
  clip?: { src: string; poster: string; alt: string };
  shots: Shot[];
  /** What was built, in the order it was built. */
  did: string[];
};

/**
 * Adding a project is adding an entry here and its pictures to public/work/.
 * Nothing else changes: the card on the home page, the page at /work/<slug>, the next-project link
 * and the drawing in the skills section all read this list. A project with no pictures still gets a
 * card and a page; it just shows its name where the pictures would be.
 */
export const projects: Project[] = [
{
    slug: "shortlist",
    title: "Shortlist",
    kind: "Recruitment system",
    summary:
      "A hiring system for HR teams. Every job gets a public apply page in Arabic and English, and every CV is scored against that job's requirements with the evidence beside the score.",
    intro:
      "An HR team reads a lot of CVs that look alike. Shortlist scores each one against the requirements of the job it applied for, and keeps the line from the CV that supports each score, so a recruiter can check the reasoning instead of trusting a number. Applications arrive through a public page per job, in Arabic or English, or from a LinkedIn export.",
    stack: ["Python", "Flask", "PostgreSQL", "HTML", "CSS", "Background worker"],
    code: "",
    featured: true,
    look: { bg: "#e8edf9", fg: "#0e1b34", glow: "#7aa2ff", dark: false },
    shots: [
      {
        src: "/work/shortlist-dashboard.jpg",
        width: 1600,
        height: 1379,
        alt: "The Shortlist dashboard: open jobs, applications, a pipeline bar chart and the top of the shortlist",
        caption: "The recruiter's dashboard: every job, its pipeline, and the strongest candidates beside it.",
      },
      {
        src: "/work/shortlist-apply-ar.jpg",
        width: 1600,
        height: 1111,
        alt: "An Arabic job page in Shortlist with the job description on the right and the apply form on the left",
        caption: "The public page a job publishes, here in Arabic with the form on the left.",
      },
    ],
    did: [
      "Built the public apply page each job publishes, in Arabic and English, with the CV upload and a consent line.",
      "Imported applicants from a LinkedIn CSV export, because LinkedIn has no public API that pushes them into other systems.",
      "Scored each CV requirement by requirement, with the evidence kept beside every score.",
      "Gave recruiters accept, review and reject with a written reason, and automatic emails above a set score.",
      "Added interview scheduling with a calendar file, a bias report that compares outcomes across groups, and retention with deletion of applicant data.",
    ],
  },
{
    slug: "insightcv",
    title: "InsightCV",
    kind: "CV analysis web app",
    summary:
      "A web app that reads a CV and shows what a recruiter sees: an analysis, a PDF report, and a score against a real job posting.",
    intro:
      "Upload a CV as a PDF and InsightCV reads it into sections, scores it and says what is missing. The job match page compares the CV with a job description word by word: the skills the posting asks for that the CV proves, the ones it does not, and the words the posting keeps repeating that the CV never uses.",
    stack: ["Python", "Flask", "PostgreSQL", "PDF parsing", "Background jobs"],
    code: "",
    featured: true,
    look: { bg: "#111128", fg: "#eceaff", glow: "#a08bff", dark: true },
    shots: [
      {
        src: "/work/insightcv-dashboard.jpg",
        width: 1244,
        height: 1600,
        alt: "The InsightCV dashboard: a score dial, the interview coach, the optimiser and a chart of past scores",
        caption: "The dashboard: the score, what to fix next, and how the score moved between uploads.",
      },
      {
        src: "/work/insightcv-jobmatch.jpg",
        width: 1440,
        height: 1112,
        alt: "The job match page: a job description on the left, a match score and the skills the CV proves on the right",
        caption: "Job match: a posting on the left, the score and the evidence on the right.",
      },
    ],
    did: [
      "Built the upload and analysis flow: a PDF goes in, the CV is parsed into sections, and a report comes out.",
      "Wrote the job match page that compares the CV with a posting and lists the skills it proves and the ones it is missing.",
      "Added a PDF export of the report and a progress page that shows the score from earlier uploads.",
      "Ran the analysis in a background job, so the page does not wait for it.",
    ],
  },
{
    slug: "insightcv-mobile",
    title: "InsightCV app",
    kind: "Flutter app",
    summary:
      "The CV analysis site rebuilt for a phone: upload a CV, read the report, match it against a posting, practise the interview and rewrite the weak lines.",
    intro:
      "The same analysis as the site, on a phone. The app talks to the same backend through its own API, so a CV analysed on the phone appears on the web and the other way round. Everything is one screen deep: pick a file, read the score, then act on it.",
    stack: ["Flutter", "Dart", "REST API", "Flask", "PostgreSQL"],
    code: "",
    featured: true,
    look: { bg: "#f0ecff", fg: "#150d33", glow: "#8b6bff", dark: false },
    shots: [
      {
        src: "/work/insightcv-mobile-screens.jpg",
        width: 1600,
        height: 1200,
        alt: "Three phone screens from the InsightCV app: choosing a CV to upload, the analysis report with a score dial, and a job match with the skills the CV proves",
        caption: "Three of the app's screens: the upload, the report, and the match against a posting.",
      },
      {
        src: "/work/insightcv-mobile-flows.jpg",
        width: 1600,
        height: 1000,
        alt: "Three more screens: the mock interview with feedback on an answer, the rewrite of a CV line before and after, and the progress of the score across uploads",
        caption: "The parts that only make sense on a phone: practising an answer, accepting a rewrite, and watching the score move.",
      },
    ],
    did: [
      "Rebuilt the site's flow for a phone: upload, report, job match, mock interview and rewrite, each one screen deep.",
      "Gave the app its own API on the same backend, so an upload from the phone and one from the web land in the same place.",
      "Kept the report readable on a small screen: the score first, then the four checks, then the line that explains each one.",
      "Built the web version of the app from the same code, served at /app beside the site.",
    ],
  },
{
    slug: "excel-analyzer",
    title: "Excel analyzer",
    kind: "Concept, in build",
    summary:
      "An idea I am building: send it a spreadsheet and it reads the file, says what the data is, lists what is wrong with it, and fixes it or shows you how.",
    intro:
      "A sheet arrives from someone else and nobody knows what is wrong with it until a total comes out wrong. The idea is a tool that reads the file first: what the data describes, which columns matter, what is broken, and what to do about each problem, by hand or in the file. It then says whether the question needs SQL or Python, writes a report a manager can read, and builds a dashboard from the cleaned sheet. It is not a product yet: the screens below are the flow as I designed it, and the build is the next step.",
    stack: ["Python", "pandas", "openpyxl", "SQL", "Charts"],
    code: "",
    featured: true,
    look: { bg: "#0a1f1e", fg: "#e8f4f0", glow: "#35d6b0", dark: true },
    shots: [
      {
        src: "/work/excel-analyzer-findings.jpg",
        width: 1600,
        height: 1200,
        alt: "A designed screen of the Excel analyzer: a file is open, the tool explains what the sheet holds, and lists five findings with a fix button beside each",
        caption: "The screen the idea is built around: what the file is, what is wrong with it, and the fix beside each finding.",
      },
      {
        src: "/work/excel-analyzer-report.jpg",
        width: 1600,
        height: 1000,
        alt: "A one-page data quality report: a summary paragraph, a table of problems with where they are and how to fix them, five numbered steps and export buttons",
        caption: "The report it writes: the problems, where they sit, and the steps to fix them, in one page.",
      },
      {
        src: "/work/excel-analyzer-dashboard.jpg",
        width: 1600,
        height: 1000,
        alt: "A dashboard built from the cleaned sheet: four summary cards, revenue by region, months and a product list",
        caption: "The last step of the flow: a dashboard built on the cleaned sheet.",
      },
    ],
    did: [
      "Worked out the flow the tool needs: read the file, say what the data is, list the problems, then fix them in place or hand over the steps.",
      "Designed the findings screen around one rule: every problem has a fix button and an explanation beside it, so nothing is fixed without the reason.",
      "Wrote the report it produces as one page a manager can read without the sheet: what was wrong, what it cost, what was done.",
      "Decided where the tool stops: when the question needs a join or a model, it says so and writes the query instead of pretending the sheet can answer it.",
    ],
  },
{
    slug: "starbucks-dashboard",
    title: "Starbucks nutrition",
    kind: "Power BI dashboard",
    summary:
      "A Power BI report on the Starbucks menu: calories, sugar and caffeine by drink, and a map of every store in the directory.",
    intro:
      "Two files: the menu with its nutrition columns, and a directory of 25,599 stores in 73 countries. The report answers the questions I had when I started: which categories are the heaviest, which drinks carry the most caffeine, and where the stores are.",
    stack: ["Power BI", "Power Query", "DAX", "Excel"],
    code: "",
    featured: true,
    look: { bg: "#e9efe2", fg: "#0b3d2a", glow: "#9fc9a8", dark: false },
    shots: [
      {
        src: "/work/starbucks-dashboard.jpg",
        width: 1600,
        height: 900,
        alt: "A green and cream Starbucks dashboard: four summary cards, a calorie chart by category, a world map of stores and a caffeine ranking",
        caption: "The report: summary cards, calories by category, the store map and the top five by caffeine.",
      },
    ],
    did: [
      "Cleaned the menu data and fixed columns that had been swapped in the source file.",
      "Built the report on my own design: the brand colours, the background and the drink images are mine.",
      "Mapped the store directory, one dot per store, with the store and country counts beside it.",
      "Ranked the top five drinks by caffeine and broke the menu down by category, calories and sugar.",
    ],
  },
{
    slug: "airline-analysis",
    title: "Indian airlines",
    kind: "Power BI dashboard",
    summary:
      "A Power BI report on five Indian airlines: passengers, ratings, route and destination filters, and a monthly passenger trend.",
    intro:
      "One page built around a filter. Pick an airline and the cards, the ratings and the charts follow. Passenger capacity, CO2 per passenger, fuel efficiency and average flight duration sit around the aircraft, with the monthly passenger trend and the profit split below.",
    stack: ["Power BI", "Power Query", "DAX"],
    code: "",
    featured: true,
    look: { bg: "#1d1210", fg: "#fdeee9", glow: "#f0796b", dark: true },
    shots: [
      {
        src: "/work/airline-dashboard.jpg",
        width: 1600,
        height: 925,
        alt: "An airline dashboard with the aircraft in the middle, four KPI cards around it, airline tabs at the top and three charts below",
        caption: "One airline at a time: the cards, the ratings and the charts all answer to the tabs at the top.",
      },
    ],
    did: [
      "Built the airline selector, so every card and chart on the page answers to one click.",
      "Laid the KPI cards around the aircraft, with a line from each card to the part of the plane it describes.",
      "Made the ratings bars, the monthly passenger trend and the passengers-by-airline chart read from the same filter.",
    ],
  },
{
    slug: "covid-sql",
    title: "Covid-19 in SQL",
    kind: "SQL analysis",
    summary:
      "Two Covid files imported into SQL Server, cleaned, and queried: cases, deaths and vaccinations by country and month.",
    intro:
      "Two files of daily Covid figures by country, imported into SQL Server by hand. The vaccination file arrived with twenty-two empty columns in the middle of it, which is what made the import fail; once they were gone the file loaded in one go. The queries answer the questions I had: how the cases and deaths moved by month, and which countries carried the most deaths for their population.",
    stack: ["SQL Server", "SSMS", "BULK INSERT", "Excel"],
    code: "",
    featured: true,
    look: { bg: "#e9eef4", fg: "#0c1a26", glow: "#3d8fd1", dark: false },
    shots: [
      {
        src: "/work/covid-sql-query.jpg",
        width: 1600,
        height: 1200,
        alt: "SQL Server Management Studio with a query grouping Egypt's rows by month, and the result grid below it with fifteen rows of cases, deaths and population",
        caption: "One country, one row per month: the query and the grid it returns.",
      },
      {
        src: "/work/covid-sql-import.jpg",
        width: 1600,
        height: 1000,
        alt: "Management Studio showing the import script: DROP TABLE, the file path, BULK INSERT with its options, and the Messages tab reporting 85,171 rows affected",
        caption: "The import that replaced the wizard: a script I can read, run and keep.",
      },
      {
        src: "/work/covid-sql-chart.jpg",
        width: 1600,
        height: 1000,
        alt: "Two charts: the top ten countries by deaths per million on 30 April 2021, and Egypt's new cases by month",
        caption: "What the queries feed: the same figures, in a shape someone can read at a glance.",
      },
    ],
    did: [
      "Imported CovidDeaths and CovidVaccinations into SQL Server, first through the Import Flat File wizard and then with a script when the wizard kept failing.",
      "Found why the vaccination file broke the import: twenty-two unnamed, empty columns in the middle of every row. Dropped them and the file went from 59 columns to 37.",
      "Wrote the CREATE TABLE with the right type for each column, then the BULK INSERT that loads the cleaned file in one pass: 85,171 rows.",
      "Queried the two tables by location, month and continent: cases and deaths over time, and deaths against population so countries could be compared at all.",
    ],
  },
{
    slug: "mena-data-story",
    title: "Egypt and its neighbours",
    kind: "Data story",
    summary:
      "A page built from World Bank data: twenty-five years of internet access and youth unemployment for Egypt and five neighbours, drawn from the indicators themselves.",
    intro:
      "One page, one question: how has internet access moved in Egypt next to Jordan, Morocco, Saudi Arabia, Tunisia and the Emirates, and what happened to youth unemployment alongside it. The numbers come from the World Bank's own indicators, cleaned by a small Python script; the page only draws them, and every card says which year its figure belongs to.",
    stack: ["Python", "HTML", "CSS", "JavaScript"],
    code: "",
    look: { bg: "#f4efe6", fg: "#161616", glow: "#c8452c", dark: false },
    shots: [
      {
        src: "/work/wb-egypt-dashboard.jpg",
        width: 1440,
        height: 1200,
        alt: "A data page headed Internet access and youth unemployment in Egypt and five MENA peers, with four figures for Egypt and a line chart comparing internet use across six countries",
        caption: "The four figures for Egypt first, then the same indicator across the six countries.",
      },
      {
        src: "/work/wb-egypt-detail.jpg",
        width: 1440,
        height: 960,
        alt: "The lower half of the same page: youth unemployment and fixed broadband charts, each labelled with its source year",
        caption: "Every chart carries the year the source reports, so nothing is read as newer than it is.",
      },
    ],
    did: [
      "Pulled the indicators from the World Bank's open data and cleaned them with a Python script, keeping the years each country actually reports.",
      "Built the page so the charts draw from the cleaned numbers, with no figure typed in by hand.",
      "Put Egypt first on every chart, then the five peers, so one country can be followed across all of them.",
    ],
  },
{
    slug: "helpdesk-requests",
    title: "Help desk",
    kind: "Request tracker",
    summary:
      "A request tracker for an IT help desk: a form on the left, the queue on the right, filters, statuses and a CSV export.",
    intro:
      "The work I did at a help desk, written down as a tool: someone fills in what broke and what they were doing, the request lands in a queue with a reference number and a priority, and the desk moves it from open to in progress to resolved. It runs in the browser and keeps everything in it, so there is no server and no account to make.",
    stack: ["HTML", "CSS", "JavaScript"],
    code: "",
    look: { bg: "#eef1f7", fg: "#0f172a", glow: "#2563eb", dark: false },
    shots: [
      {
        src: "/work/helpdesk-desktop.jpg",
        width: 1440,
        height: 1000,
        alt: "A help desk page with a new request form on the left and a list of requests with reference numbers, priorities and statuses on the right",
        caption: "The form and the queue side by side, with a reference number and a priority on every request.",
      },
      {
        src: "/work/helpdesk-validation.jpg",
        width: 1440,
        height: 1000,
        alt: "The same help desk page with the required fields marked and an error shown for a field left empty",
        caption: "Required fields are checked before a request is accepted, with the message next to the field.",
      },
      {
        src: "/work/helpdesk-mobile.jpg",
        width: 390,
        height: 844,
        alt: "The help desk page on a phone, the form stacked above the queue",
        caption: "The same page on a phone, where the form sits above the queue.",
      },
    ],
    did: [
      "Built the form with the fields a help desk actually needs: who, which department, what broke, and what the screen said.",
      "Gave every request a reference number, a priority and a status, and made the queue filter by any of them.",
      "Added search, sorting and a CSV export so the queue can leave the page.",
      "Kept it serverless: it saves in the browser, so it opens and works with nothing installed.",
    ],
  },
{
    slug: "portfolio-site",
    title: "This site",
    kind: "Front end",
    summary:
      "The site you are reading. One list of projects draws every card, page, link and the drawing in the skills section, and the opening is a wall of steel blocks that builds the initials.",
    intro:
      "A portfolio goes stale the moment adding a project means editing five files. Here one list holds every project, and the home page, each project page, the next-project link and the drawing in the skills section all read from it, so a new entry is one object and its pictures. The opening is drawn by hand in WebGL2 with no 3D library behind it: a wall of steel blocks turns, separates and builds the two initials, and the hero underneath moves as the page scrolls.",
    stack: ["Next.js", "React", "TypeScript", "WebGL2", "GSAP"],
    code: "https://github.com/ahmedinformation20-ux/portfolio",
    look: { bg: "#0d0f13", fg: "#f2f4f8", glow: "#8fb6ff", dark: true },
    shots: [
      {
        src: "/work/portfolio-hero.jpg",
        width: 1356,
        height: 847,
        alt: "The top of the portfolio: a large name, a portrait, and a line about what is built",
        caption: "The hero, with the portrait and the name.",
      },
      {
        src: "/work/portfolio-work.jpg",
        width: 1356,
        height: 847,
        alt: "A project card on the work section, with its pictures, the stack used and a link into the project",
        caption: "A card in the work list: the pictures, the stack, and a way into the project.",
      },
      {
        src: "/work/portfolio-skills.jpg",
        width: 1356,
        height: 847,
        alt: "The skills section, with the drawing of a stack of screens beside the list",
        caption: "The drawing beside the skills list, built from the same project list.",
      },
    ],
    did: [
      "Held every project in one typed list, so the cards, the pages, the next-project link and the skills drawing cannot drift apart.",
      "Wrote the opening in raw WebGL2: one shader pair, instanced blocks, no 3D library in the bundle.",
      "Made the whole thing readable without JavaScript-heavy waiting: the name and the text are in the HTML, and the canvas only decorates them.",
      "Kept the weight down: no icon font, no component library, the icons and the mark drawn as paths.",
    ],
  },
];

/** The project's colours as CSS variables, for an element with the class `look` (globals.css). */
export const lookOf = ({ look }: Project) => ({ "--bg": look.bg, "--fg": look.fg, "--accent": look.glow }) as CSSProperties;

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
