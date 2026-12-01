// All site content lives here. Edit this file to update the site.
export const profile = {
  name: "Dhruv Patel",
  role: "Full-Stack Developer",
  bio: "Third-year Computer Science student at the University of Regina, building full-stack web apps with TypeScript, React and PostgreSQL.",
  email: "dhruv2505@icloud.com",
  github: "https://github.com/Drv2709",
  linkedin: "https://www.linkedin.com/in/dhruv-patel-ba71892b3/",
  // Add your PDF at public/resume.pdf, then set this to "/resume.pdf" to turn the Resume links on.
  resumeUrl: "/Dhruv_Patel_Resume.pdf",
  // Add your photo at public/profile.jpg, then set this to "/profile.jpg".
  photoUrl: "/profile.jpeg",
  currently: "Personal Shopper, Real Canadian Superstore",
  studying: "B.Sc. Computer Science, University of Regina",
  graduating: "April 2028",
};

export const experience = [
  {
    title: "Personal Shopper",
    company: "Real Canadian Superstore (PCX)",
    date: "Sep 2025 - Present",
    location: "Regina, SK",
    summary:
      "High-volume digital order fulfillment and inventory management in a fast-paced retail environment.",
    bullets: [
      "Fulfilled online grocery orders in a store handling about 190-240 orders and 6,500-9,000 items per day, using order management software and handheld scanners to keep the digital database in sync with physical inventory.",
      "Averaged 180-200 units per hour against a 100 units-per-hour target by applying algorithmic thinking to plan efficient pick routes and updating item locations in the system in real time.",
      "Debugged inventory discrepancies and out-of-stock errors in real time, using dynamic substitution logic to prevent failed orders.",
      "Prioritized high-volume order queues and logged thousands of daily SKU inputs while maintaining a low error rate.",
    ],
    tags: [
      "Handheld Scanners",
      "Order Management Systems",
      "Inventory Databases",
      "RF Communication",
    ],
  },
];

export const projects = [
  {
    title: "LedgerLite",
    subtitle: "Double-entry payments platform",
    description:
      "A small but production-minded payments app built around an immutable double-entry ledger. Users hold accounts and move money atomically, and mistakes are reversed with opposite entries instead of edits. Race-safe transfers use idempotency keys and database locking.",
    features: [
      "Balances calculated from ledger entries, never stored",
      "Atomic transfers with overdraft protection and idempotent retries",
      "HttpOnly-cookie JWT auth with CSRF protection",
      "Reversals, history with filters, and a read-only admin API",
    ],
    tags: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "PostgreSQL",
      "Flyway",
      "React",
      "TypeScript",
      "Vite",
      "TanStack Query",
      "Docker",
      "GitHub Actions",
      "Testcontainers",
    ],
    demo: "https://ledgerlite-wg8w.onrender.com/",
    source: "https://github.com/Drv2709/ledgerlite",
    notes: [
      [
        "How it works",
        "A balance is SUM(credits) - SUM(debits) over append-only ledger entries. A transfer locks both account rows, checks the balance, then posts matching debit and credit entries in one database transaction.",
      ],
      [
        "A design decision",
        "No balance column. An UPDATE balance = balance + x can lose updates under concurrency and erases history, while summing entries is auditable. Postgres triggers keep entries append-only and balanced.",
      ],
      [
        "What it had to get right",
        "Concurrency and money. Accounts lock in ascending id order so opposite transfers cannot deadlock, and amounts are BigDecimal and NUMERIC(19,4), never floats. A 10-thread test confirms exactly 5 of 10 transfers succeed on a $50 account.",
      ],
      [
        "Limitations",
        "A portfolio project, not a payment processor: no external payment rails, email verification, password reset or rate limiting. Transfers stay within one currency.",
      ],
    ],
  },
  {
    title: "Chirp",
    subtitle: "Minimal Twitter clone",
    description:
      "A server-rendered social app with text posts, follow requests that need approval, likes and comments. Built with Express, TypeScript, Prisma and EJS as a portfolio project for The Odin Project, and deployed on Render with a Neon Postgres database.",
    features: [
      "Sign up and log in with sessions stored in Postgres",
      "Follow requests that the other person accepts or rejects",
      "Feed of your posts and accepted follows, paginated",
      "Likes, comments, and profiles with Gravatar avatars",
    ],
    tags: [
      "Node.js",
      "Express",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "passport-local",
      "Zod",
      "EJS",
      "Render",
      "Neon",
    ],
    demo: "https://chirp-gm8i.onrender.com",
    source: "https://github.com/Drv2709/chirp",
    notes: [
      [
        "How it works",
        "Express renders EJS pages and Prisma talks to PostgreSQL. A Follow row moves from PENDING to ACCEPTED, and the feed shows your posts plus posts from accepted follows.",
      ],
      [
        "A design decision",
        "Rejecting or cancelling a follow request deletes the row, so the same person can request again. This keeps the follow state machine to two states.",
      ],
      [
        "What it had to get right",
        "Security basics: bcrypt cost 12, httpOnly and sameSite cookies, a CSRF token on every state-changing form, Zod validation on all input, and server-side ownership checks.",
      ],
      [
        "Limitations",
        "No images, notifications or real-time updates, and the layout is plain CSS with no client-side framework. The free hosting tier sleeps when idle.",
      ],
    ],
  },
];

export const education = {
  degree: "Bachelor of Computer Science",
  school: "University of Regina",
  graduation: "April 2028",
  coursework: [
    ["CS 115", "Object-Oriented Design"],
    ["CS 210", "Data Structures"],
    ["CS 335", "Computer Networks"],
    ["MATH 110", "Calculus I"],
    ["MATH 217", "Differential Equations"],
  ],
  inProgress: [
    ["CS 340", "Advanced Data Structures and Algorithms"],
    ["CS 285", "Web Development and Databases"],
  ],
};

export const about = [
  "I'm Dhruv Patel, a Computer Science student at the University of Regina. I work mainly with TypeScript, React and backend development, and I keep looking to deepen my understanding of the systems behind web applications.",
  "I'm a practical learner who likes turning what I study into real, working software. I want to understand how everything fits together: how data flows, how to structure backend APIs, and how to handle edge cases like race-safe transfers and authentication.",
  "My personal projects are where I explore this, from an immutable double-entry ledger in Java and Spring Boot to a full-stack Twitter clone with Express, Prisma and PostgreSQL.",
];

export const skills = {
  "Most experience": [
    "Express",
    "JavaScript",
    "TypeScript",
    "PostgreSQL",
    "Git",
    "GitHub",
  ],
  "Also used": [
    "React",
    "Node.js",
    "REST APIs",
    "C++",
    "Vite",
    "Next.js",
    "GitHub Actions",
    "Prisma",
    "Docker",
    "Zod",
    "JWT",
    "TanStack Query",
    "Flyway",
    "Testcontainers",
  ],
  "Currently learning": ["Java", "Spring Boot"],
};
