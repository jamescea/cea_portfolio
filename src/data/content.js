// Single source of truth for portfolio content.
// Everything here comes from James's resume and his own updates — edit here, not in components.

export const profile = {
  fullName: 'James Howard Villaroza Cea',
  displayName: 'James Cea',
  firstName: 'James',
  role: 'Full-Stack Web & Mobile Developer',
  location: 'Pateros, Metro Manila, Philippines',
  email: 'jamesvcea@gmail.com',
  phone: '+63 998 287 2785',
  phoneHref: 'tel:+639982872785',
  linkedin: 'https://www.linkedin.com/in/james-howard-cea-094a79442',
  github: 'https://github.com/jamescea',

  // Availability — change it here and the hero ticker, About sheet, Journey
  // classified, Contact copy and the "open for work" badges all follow.
  status: {
    label: 'Open for work',
    availability: 'Available now',
    current: 'Full-Stack Developer Intern at FLOZAD',
    contactLine: 'I’m open for work and available to start right away.',
    // Journey section's newspaper classified
    ad: {
      headline: 'Available for work — start immediately.',
      body: 'Full-stack web & mobile developer. React, Node/Express and MongoDB on the web; Flutter and React Native on mobile. Real team and client work at FLOZAD. Writes the requirements down first, then tests against them.',
    },
  },
}

// Hero ticker (the open-for-work label is pulled from profile.status)
export const ticker = ['Developer', 'Creator', 'Problem solver', 'Web apps', 'Mobile apps', 'Metro Manila', profile.status.label, 'Full-stack @ FLOZAD']

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]

// Only skills James has confirmed. Don't add any until he does.
// `lead` marks the item shown largest in its group (with an optional note).
export const skillGroups = [
  { key: 'programming', title: 'Programming', items: ['JavaScript', 'Python'], tone: 'red' },
  { key: 'frontend', title: 'Frontend', items: ['React.js', 'HTML', 'CSS', 'Tailwind CSS'], tone: 'mustard' },
  { key: 'backend', title: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs'], tone: 'cobalt' },
  { key: 'mobile', title: 'Mobile', items: ['Flutter', 'React Native'], tone: 'red', lead: 'Flutter', note: 'Building the SamaOne resident app with it at FLOZAD.' },
  { key: 'tools', title: 'Tools', items: ['Git', 'GitHub', 'Visual Studio Code', 'Figma'], tone: 'cream' },
  { key: 'database', title: 'Database', items: ['MongoDB'], tone: 'orange' },
  { key: 'deployment', title: 'Deployment', items: ['Vercel'], tone: 'cobalt' },
]

/* ─────────────────────────── Experience: FLOZAD ───────────────────────────
   Rules: no invented metrics, user counts, client quotes, logos or features.
   The repos are private — no repo links, admin URLs or customer data.
   Anything unconfirmed is a TODO(James) and simply isn't shown. */
export const experience = {
  company: 'FLOZAD',
  role: 'Full-Stack Developer Intern',
  dates: 'November 2026 – Present',
  setup: 'Hybrid · O & L Building',
  opener: { caption: 'November 2026. James joins FLOZAD…', bubble: 'Okay. What are we building?' },
  intro: 'Two stories from FLOZAD so far: designing and building for an HOA platform, and chasing a POS bug across two screens.',
  crewCaption: 'On site at Leannie’s.',

  samaone: {
    id: 'samaone',
    part: 1,
    name: 'SamaOne',
    kicker: 'HOA & subdivision management platform · Philippines',
    brief: 'A platform for running homeowners’ associations and subdivisions, built by a small team as three products.',
    products: [
      { name: 'Resident app', platform: 'Mobile · Flutter', who: 'Me' },
      { name: 'Guard app & vendors', platform: 'Tablet', who: 'Elmira' },
      { name: 'Admin portal', platform: 'Web', who: 'El-Jane' },
    ],
    registration: 'Resident and guard sign-up: full name, email, phone and password.',
    build: 'I build the Resident mobile app in Flutter.',
    design: 'I also designed the product in Figma: the resident app, the guard app, the admin portal and every finance flow.',
    financeFlows: [
      { side: 'Residents', items: ['Bills & statement of account', 'Payments & receipts', 'Meralco bill payment', 'Auto-debit & saved cards', 'Documents & financials'] },
      { side: 'Admins', items: ['Billing', 'Payment verification', 'Collections', 'Delinquency', 'Financial reports'] },
    ],
    // Teammates get the credit for their parts; never present their work as James's.
    teammates: [
      { name: 'Elmira', work: 'guard app & vendors' },
      { name: 'El-Jane', work: 'admin portal' },
    ],
    tech: ['Flutter', 'Figma', 'Git/GitHub'], // TODO(James): add the backend & database once confirmed
    deskCaption: 'The resident app, frame by frame.',
    lunchCaption: 'Meanwhile… lunch.',
  },

  leannies: {
    id: 'leannies',
    part: 2,
    name: 'Leannie’s POS',
    kicker: 'Point of sale for a food business · client project under FLOZAD',
    role: 'Full-stack: I work across every feature of the POS, web and mobile, plus bug fixing.',
    establishing: 'Meanwhile, at the counter…',
    tech: [], // TODO(James): confirm the stack. Nothing is listed until you do (no guessing frameworks).
    caseFile: {
      title: 'The order display that kept blacking out',
      // TODO(James): set to true once the fix is confirmed (only then does the site say "fixed"),
      // or false if it's still open. null = not confirmed yet → the strip ends "To be continued…".
      resolved: null,
      problem: {
        bubble: 'Webpage not available.',
        text: 'The customer-facing order display, an Android WebView kiosk on its own screen, kept dropping to “Webpage not available” after the main POS refreshed. While the cashier rang up an order, it didn’t show the live items or prices.',
      },
      investigation: {
        bubble: 'Add, change, remove, clear… does every tap reach that screen?',
        text: 'Traced how each cart change (add, quantity change, remove, clear) syncs from the main register to the customer display.',
      },
      work: {
        caption: 'Later that sprint…',
        items: [
          'Making the display get an update on every cart change, not only at checkout.',
          'Giving the second screen scoped, read-only access, so it doesn’t fail on login/CSRF redirects without the cashier’s session.',
          'Keeping the last order on screen and retrying gracefully when the network drops, instead of a hard reload loop.',
        ],
      },
      result: {
        fixed: { caption: 'Case closed.', bubble: 'Every item. Every price. Live.', text: 'The display stays up through POS refreshes and shows the order as it’s rung up.' },
        open: { caption: 'To be continued…', text: 'Final result to be confirmed.' },
      },
      skills: ['Real-time sync', 'Session & auth edge cases', 'Android WebView behavior', 'Debugging across devices'],
    },
  },

  // Photo slots → image names in src/data/images.json (made by scripts/image-pipeline/export_images.py).
  // A slot whose image is missing or still `needsConsent: true` in images.json isn't rendered.
  // Alt text names nobody but James. Screens are printed over in halftone by the pipeline.
  photos: {
    opener: { name: 'flozad-thumbs-up', alt: 'James giving a thumbs-up in a selfie at the office', position: '50% 30%' },
    desk: {
      name: 'flozad-desk',
      alt: 'James’s laptop on his desk at the office, a Figma file open on it. The screen is printed over in halftone dots so nothing on it can be read.',
      position: '50% 28%',
    },
    // needsConsent: other people at the table
    lunch: { name: 'flozad-lunch', alt: 'Lunch at the office: boxed spaghetti and burger steak on the shared table, laptops behind', position: '50% 60%' },
    storefront: {
      name: 'leannies-storefront',
      alt: 'Leannie’s drive-up booth: a green order window under the Leannie’s sign, with menu boards along the drive-up lane',
      position: '50% 22%',
    },
    problem: {
      name: 'leannies-display-error',
      alt: 'The customer display, a small screen set into a green kiosk, showing “Webpage not available”. The address and error lines under it are printed over in halftone.',
      position: '50% 18%',
    },
    // needsConsent: the cashier at the terminal
    investigation: {
      name: 'leannies-pos',
      alt: 'An order being rung up on the POS terminal inside the booth. The terminal, phone and CCTV screens are printed over in halftone.',
      position: '50% 55%',
    },
    // The result panel's photo follows caseFile.resolved: checking the display while it's open, thumbs-up once fixed.
    result: { name: 'leannies-kiosk-check', alt: 'James leaning in to check the customer display on the green Leannie’s kiosk by the drive-up lane', position: '35% 38%' },
    resultFixed: { name: 'leannies-kiosk-thumbs', alt: 'James smiling with a thumbs-up beside the Leannie’s kiosk', position: '50% 40%' },
    // needsConsent: two other people in the selfie
    crew: { name: 'flozad-crew', alt: 'Group selfie of James and two others in front of the Leannie’s storefront', position: '50% 45%' },
  },
}

// Links: set `github` / `live` / `screenshot` to a real value when available.
// Nothing is rendered for a link that is null, so nothing fake ever shows.
export const projects = {
  taskflow: {
    issue: '01',
    name: 'TaskFlow',
    kicker: 'Task Management Web System',
    date: 'October 2026',
    role: 'Full-Stack Developer',
    description:
      'A task management web application that helps users organize tasks, manage deadlines, track progress and keep an eye on recent activity — all from one dashboard.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    features: [
      { title: 'User authentication', body: 'Sign-up and sign-in so each user’s tasks stay their own.' },
      { title: 'Task CRUD', body: 'Create, view, edit and delete tasks without friction.' },
      { title: 'Progress dashboard', body: 'Progress, completion status and upcoming deadlines at a glance.' },
      { title: 'Activity feed', body: 'Recent activities logged so nothing slips through.' },
    ],
    screenshot: null, // e.g. '/images/projects/taskflow.webp'
    github: null, // no public repo yet
    live: 'https://taskflow-frontend-kappa-vert.vercel.app/',
  },
  guided: {
    issue: '02',
    name: 'GuidED',
    kicker:
      'Student Discipline Management System with Incident Reporting and AI-Assisted Behavioral Risk Prediction',
    date: 'March 2026 – October 2026',
    role: 'Documenter | System Analyst',
    description:
      'A capstone system that helps schools record incidents, manage student discipline cases and flag behavioral risk early with AI assistance. My part: making sure what got built matched what was specified — and proving it through testing.',
    tech: ['React', 'React Native', 'Node.js', 'Express.js', 'MongoDB', 'Firebase', 'Gemini API'],
    responsibilities: [
      { step: 'Requirements', body: 'Documented the system requirements.' },
      { step: 'Specifications', body: 'Prepared functional specifications and acceptance criteria.' },
      { step: 'Testing', body: 'Tested system functionality against the requirements to find defects.' },
      { step: 'Findings', body: 'Documented testing findings and inconsistencies.' },
      { step: 'Revisions', body: 'Coordinated revisions based on adviser and panel feedback.' },
    ],
    screenshot: null, // e.g. '/images/projects/guided.webp'
    github: null, // no public repo
    live: 'https://www.guided-olhrs.com/',
    liveLabel: 'Live site',
  },
}

export const education = {
  school: 'National University – Mall of Asia',
  degree: 'Bachelor of Science in Information Technology',
  specialization: 'Mobile and Web Applications',
  years: '2023 – 2027',
}

export const leadership = {
  org: 'Junior Philippine Computer Society (JPCS) – NU MOA',
  role: 'Chapter Representative',
  years: '2023 – 2025',
  place: 'Pasay, Metro Manila, Philippines',
  points: [
    'Represented fellow IT students in organization-related activities.',
    'Supported the coordination of student activities.',
    'Participated in chapter events and initiatives.',
  ],
}

export const timeline = [
  { year: '2023', title: 'Started BSIT at NU – Mall of Asia', note: 'Specializing in Mobile & Web Applications.' },
  { year: '2023', title: 'JPCS Chapter Representative', note: 'Representing fellow IT students through 2025.' },
  { year: '2026', title: 'GuidED capstone', note: 'Documenter & System Analyst, March – October.' },
  { year: '2026', title: 'Shipped TaskFlow', note: 'Full-stack task management app, October.' },
  { year: '2026', title: 'Joined FLOZAD as Full-Stack Developer Intern', note: 'November. Hybrid, O & L Building.' },
  { year: '2026', title: 'SamaOne resident app (Flutter)', note: 'Building it, and designed the product in Figma.' },
  { year: '2026', title: 'Leannie’s POS — web & mobile', note: 'Client project: features and bug fixing.' },
  { year: '2027', title: 'Expected graduation', note: 'BSIT-MWA, Class of 2027.' },
]
