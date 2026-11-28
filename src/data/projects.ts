export interface Project {
  slug: string;
  title: string;
  description: string;
  /** Rendered as HTML, so it may contain links; escape a literal & as &amp;. */
  longDescription?: string;
  tech: string[];
  image?: string;
  github?: string;
  link?: string;
}

export const projects: Project[] = [
  {
    slug: "petpile",
    title: "PetPile",
    description: "3D browser tactics game - dogs, cats, and birds fight over one squeaky toy",
    longDescription: "A 3D real-time tactics game that runs in the browser. You command a team of dogs, cats, and birds on a tabletop arena where both sides are after the same squeaky toy — fetch it, carry it home, and hold it in your scoring zone until the point fills in. First to three wins. Dogs and cats can carry the toy; birds can't, but they can dive on the other team from above. Play against the computer across four arenas — High ground, River, Cave, and Picket maze — each with its own terrain to route around. Built on a deterministic TypeScript simulation and rendered with Babylon.js, with nothing to install.",
    tech: ["TypeScript", "Babylon.js", "WebGL 2"],
    image: "/files/uploads/labs/petpile-screenshot.webp",
    link: "https://petpile.sdanzig.workers.dev",
  },
  {
    slug: "propsnagger",
    title: "PropSnagger",
    description: "Prop search for filmmakers - local rental catalogs searchable by keyword or by scene",
    longDescription: "A prop finder for independent filmmakers. Local prop houses publish their inventory as PDF catalogs, photo galleries, and web stores that each have to be searched separately — PropSnagger pulls them into one searchable catalog of thousands of items from suppliers in and around Pittsburgh. Search by keyword, narrow by vendor, decade, or distance, and every result links back to the supplier's own listing. Or paste a scene from your script and an AI model works out what props it calls for and picks matches from the catalogs. Offered free as a service of the <a href=\"https://cookiesfilmfest.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Cookies &amp; Comedy Film Festival</a>.",
    tech: ["Astro", "Cloudflare Workers", "Workers AI"],
    image: "/files/uploads/labs/propsnagger-screenshot.webp",
    link: "https://propsnagger.com",
  },
  {
    slug: "streetcam",
    title: "Streetcam",
    description: "AI security camera that detects suspicious activity around vehicles using vision AI",
    longDescription: "Turns any webcam into a street-level security monitor that runs locally on your machine. Point it at your driveway or parking spot and Streetcam watches for suspicious activity — someone lingering near your car, trying door handles, or taking packages off a porch. It uses YOLO and Qwen-VL as edge models for real-time detection and scene analysis, with the option to escalate to a frontier cloud model when a scene needs deeper reasoning. Alerts include annotated screenshots so you can see exactly what triggered them.",
    tech: ["Python", "YOLO", "Qwen-VL"],
    image: "/files/uploads/labs/streetcam-screenshot.webp",
  },
  {
    slug: "scouter",
    title: "Scouter",
    description: "Film industry contact intelligence - extracts and enriches contacts from credits",
    longDescription: "A contact management tool for the film industry. Add people from credits, festival catalogs, or your own network and Scouter keeps everything in one place — profiles, representation details, social links — enriched with AI-assisted lookups. Includes analytics on your network and easy export, useful for producers, sales agents, or anyone who needs organized access to their industry contacts.",
    tech: ["Python", "FastAPI", "AI"],
    image: "/files/uploads/labs/scouter-screenshot.webp",
  },
  {
    slug: "ghostflow",
    title: "GhostFlow",
    description: "Flow-first Kanban board where neglected work fades into a 3D graveyard",
    longDescription: "A Kanban board that takes stale work seriously. Tickets flow through five columns — Backlog, Startable, Doing, Review, Done — and any ticket that sits idle too long fades out of the board and lands in a 3D graveyard rendered with tombstones. From the graveyard you can resurrect tickets or let Ghostkeeper, an AI compaction agent, merge related dead tickets into summary tombstones. Riddles gate key transitions to keep work intentional, and AI checks powered by OpenRouter provide feedback at the startable and review stages.",
    tech: ["Next.js", "FastAPI", "Three.js", "PostgreSQL"],
    image: "/files/uploads/labs/ghostflow-screenshot.webp",
  },
  {
    slug: "witrank",
    title: "Witrank",
    description: "Tournament framework that evaluates AI models on jokes, code, recipes, and more",
    longDescription: "A tournament system for comparing AI models head-to-head. Pick a challenge — write a joke, generate a recipe, solve a coding problem, tell a story — and Witrank runs it across multiple models simultaneously, scores the results, then coaches each model on what worked before the next round. This reinforcement learning loop means outputs improve across iterations as models learn from feedback. Uses OpenRouter to access models from OpenAI, Anthropic, Google, and others, with a Svelte dashboard that tracks scores using a consistent rubric across rounds.",
    tech: ["Python", "Svelte", "OpenRouter"],
    image: "/files/uploads/labs/witrank-screenshot.webp",
  },
  {
    slug: "20plots",
    title: "20plots",
    description: "AI story generator - transform dreams and anecdotes into plots across 44 genres",
    longDescription: "A brainstorming tool for overcoming writer's block. Describe something personal — a dream you had, a childhood memory, an overheard conversation — and 20plots generates story plots across 44 genres, from noir to sci-fi to magical realism. Because each plot draws on elements you provided, the results feel personally connected rather than generic. Pick any plot that grabs you and 20plots can generate a sample scene from one of its most compelling moments, written in your choice of format — screenplay, prose, teleplay — so you can feel out the tone before committing to a draft.",
    tech: ["Java", "React", "OpenAI"],
    image: "/files/uploads/labs/20plots-screenshot.webp",
    github: "https://github.com/sdanzig/20plots",
  },
  {
    slug: "peloton",
    title: "Peloton Calendar",
    description: "Auto-add favorite instructor classes to Google Calendar",
    longDescription: "A simpler, more intuitive way to browse the Peloton schedule and get classes onto your calendar. Pick your favorite instructors and class types — cycling, strength, yoga, meditation — and it monitors for new classes, automatically creating Google Calendar events with instructor, duration, and time details. Built because the official scheduling experience left something to be desired.",
    tech: ["Python", "Next.js"],
    image: "/files/uploads/labs/peloton-screenshot.webp",
  },
];
