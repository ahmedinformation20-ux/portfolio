/**
 * Everything the site says about Ahmed lives in this file: the words, the links, the dates and the
 * lists. No component holds a name or a link of its own, so changing the site is editing this file.
 *
 * A value left as "" is a gap the site hides: an empty link takes its button away, an empty CV takes
 * the download buttons away, an empty photo shows the monogram in the hero instead.
 */

export type Site = {
  name: string;
  fullName: string;
  role: string;
  city: string;
  email: string;
  /** As it should be read. The WhatsApp link is built from it. */
  phone: string;
  /** A file in public/. */
  cv: string;
  github: string;
  linkedin: string;
  whatsapp: string;
  telegram: string;
  instagram: string;
  /** public/portrait/photo.webp, 1000 by 914. The hero shows the monogram until this is set. */
  photo: string;
  /** Optional: the same picture of you as a machine. It is what the pointer brings back in the hero. */
  photoMachine: string;
  /** One line under the name. */
  pitch: string;
  /** The first paragraph of About. */
  about: string;
  /** The line above the email in Contact. */
  contact: string;
};

export const site: Site = {
  name: "Ahmed Ibrahim",
  fullName: "Ahmed Ibrahim",
  role: "IT support and data analysis",
  city: "Tel El Kebir, Ismailia, Egypt",
  email: "ahmedinformation20@gmail.com",
  phone: "+20 120 852 0400",
  cv: "/Ahmed-Ibrahim-CV.pdf",
  // TODO: profile links. Any one left empty drops out of the contact list.
  github: "https://github.com/ahmedinformation20-ux",
  linkedin: "https://www.linkedin.com/in/ahmed-ibrahim-awad-allah-168250378",
  whatsapp: "https://wa.me/201208520400",
  telegram: "",
  instagram: "",
  // TODO: your photo at public/portrait/photo.webp, 1000 by 914, then "/portrait/photo.webp" here.
  photo: "/portrait/photo.webp",
  photoMachine: "/portrait/photo-machine.webp",
  pitch: "I read data with SQL, Power BI and Python, and I keep the machines that produce it running.",
  about:
    "I'm an IT student in Ismailia. I did a help desk traineeship at IETOS, fixing hardware, Windows and network problems for the people using them. The rest of my time goes on data: cleaning it in Excel and SQL, then building Power BI reports that answer a question instead of showing every number.",
  contact: "I am in Tel El Kebir, Ismailia, looking for an IT internship where the work is half support and half data.",
};

export const nav = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "education", label: "Education" },
] as const;

export const facts = [
  { label: "Studying", value: "Computer and Information Systems Management, Higher Institute for Computers and Management Information Systems" },
  { label: "Third year, graduating", value: "2028" },
  { label: "Looking for", value: "An IT internship" },
] as const;

/**
 * Tools are keys of lib/icons.ts; anything without a logo of its own goes in `also`.
 * `sheet` is the layer of the drawing beside the list that belongs to the group, and `seen` links
 * the group to projects by slug (a slug that is not in lib/projects.ts is simply skipped).
 */
export const skills = [
  {
    title: "Data",
    line: "Getting numbers into a shape someone can read.",
    sheet: "data",
    tools: ["sqlserver"],
    also: "Excel (pivot tables, XLOOKUP, Power Query), Power BI (data model, DAX, dashboards), Python (pandas, NumPy, matplotlib)",
    seen: ["starbucks-dashboard", "airline-analysis"],
  },
  {
    title: "Python and the web",
    line: "The rules behind a page, and the database under them.",
    sheet: "api",
    tools: [],
    also: "PostgreSQL, Jinja templates, REST routes, background jobs",
    seen: ["insightcv", "shortlist"],
  },
  {
    title: "Front end",
    line: "The part people see and fill in.",
    sheet: "page",
    tools: ["javascript"],
    also: "HTML, CSS, responsive pages",
    seen: ["shortlist", "insightcv"],
  },
  {
    title: "Tools",
    line: "What the work is done with.",
    sheet: "all",
    tools: ["git", "github"],
    also: "VS Code, Windows administration, n8n workflow automation, UML modelling",
    seen: [],
  },
] as const;

/** Degrees and diplomas get a large sheet each. `parts` draws the time they took, one block per year or month. */
export const education = [
  {
    kind: "Diploma",
    title: "Computer and Information Systems Management",
    from: "Higher Institute for Computers and Management Information Systems",
    when: "Third year, expected 2028",
    // TODO: add { label: "Four years", count: 4 } here once the years are settled.
    parts: [] as { label: string; count: number }[],
    points: ["IT fundamentals, data analysis, front-end development and technical support."],
  },
] as const;

export type Certificate = {
  title: string;
  from: string;
  /** For example "March 2027". */
  when: string;
  /** A picture of the certificate in public/certificates, with its real size. It opens large when clicked. */
  image?: { src: string; width: number; height: number };
  /** The page where the certificate can be checked. */
  link?: string;
};

/** Newest first. The part of the page for them appears with the first one you add here. */
export const certificates: Certificate[] = [];

/** Listed under "More builds", after any project in lib/projects.ts that is not `featured`. */
export const smallBuilds: { title: string; text: string; image?: string; width?: number; height?: number; href: string }[] = [];

/**
 * The two text sheets of the drawing beside the skills list: a few routes and a few table names.
 * They are drawn from these lists, so the picture is never a listing of somebody else's API.
 * TODO: swap them for routes and tables from one of your own projects.
 */
export const sheets = {
  api: ["GET /api/health", "POST /api/login", "GET /api/items", "PUT /api/items/{id}", "DELETE /api/items/{id}"],
  data: ["users", "sessions", "items", "jobs"],
} as const;

/** Set NEXT_PUBLIC_SITE_URL once the site has its own domain. */
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
);
