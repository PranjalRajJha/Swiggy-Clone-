// All the content on the site lives in this file.
// Edit the values here and the matching section updates by itself.

import {
  Binary,
  Boxes,
  ChartScatter,
  Cpu,
  Database,
  Layers,
  MessageSquareText,
  Network,
  Sparkles,
  Table2,
  Webhook,
  Workflow,
} from 'lucide-react'
import {
  SiCplusplus,
  SiCss,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiPostman,
  SiPython,
  SiReact,
  SiRedis,
  SiRedux,
  SiScikitlearn,
  SiSocketdotio,
  SiTailwindcss,
} from 'react-icons/si'

export const profile = {
  name: 'Pranjal Raj Jha',
  role: 'Computer science student and aspiring software development engineer',
  intro:
    'I learn by building. In June 2026 I was practising React on small apps. By December I had a coding platform live, with its own backend, code execution and AI assistant, and I had led two student teams to working projects.',
  email: 'pranjalraj216@gmail.com',
  github: 'https://github.com/PranjalRajJha',
  linkedin: 'https://www.linkedin.com/in/pranjal-raj-jha-408b7933a/',
  resume: '/Pranjal_Raj_Jha_Resume.pdf', // file in the public folder
  facts: [
    { label: 'Studying', value: 'B.Tech CSE (AI), third year' },
    { label: 'University', value: 'Bennett University, Greater Noida' },
    { label: 'Graduating', value: '2028' },
    { label: 'Main project', value: 'CodeDojo', href: '#codedojo' },
    { label: 'Open to', value: 'Software engineering internships and placements' },
  ],
}

export const about = {
  developer: [
    "I'm a third-year computer science student at Bennett University, specialising in AI. I started with small JavaScript pages, moved on to React, and now I mostly build complete applications: the interface, the API behind it and the database underneath.",
    "CodeDojo is my biggest project so far. It taught me how much has to happen between someone pressing Submit and a verdict appearing on the screen. I've also been adding AI to my projects where it does a real job, like turning a model's prediction into a plan an advisor can follow.",
    "There's still plenty I don't know, especially about backend design and larger systems. That's the part I look forward to.",
  ],
  chess:
    "There's no luck to blame in chess. You look for good moves, check what the other side can do about them, and then commit. Debugging feels a lot like that.",
  gym: "I train regularly, mostly for strength. Progress is slow and you can't fake it: you show up, add a little weight and repeat. I try to treat DSA practice the same way.",
}

// The last move of Morphy's "Opera Game" (Paris, 1858).
export const chessPuzzle = {
  caption: "Morphy's Opera Game, Paris, 1858. White to move and mate in one.",
  start: '1n2kb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2KR4',
  solved: '1n1Rkb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2K5',
  solvedSquares: ['d1', 'd8'],
  description:
    'Chess position. White: king c1, rook d1, bishop g5, pawns a2, b2, c2, e4, f2, g2, h2. Black: king e8, queen e6, rook h8, bishop f8, knight b8, pawns a7, e5, f7, g7, h7.',
  moves: [
    { move: 'Be7', reply: 'Not quite. Black can take that bishop in three different ways.' },
    {
      move: 'Rd8',
      correct: true,
      reply: 'Checkmate. The bishop on g5 protects the rook, so the king has nowhere to go.',
    },
    { move: 'Rd7', reply: 'Close, but the king, queen and knight can all take that rook.' },
    { move: 'Bd8', reply: 'That puts the bishop on the one square your rook needs.' },
  ],
}

export const skills = [
  {
    category: 'Languages',
    items: [
      { name: 'C++', icon: SiCplusplus },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'Python', icon: SiPython },
      { name: 'SQL', icon: Database },
    ],
  },
  {
    category: 'Frontend',
    items: [
      { name: 'HTML', icon: SiHtml5 },
      { name: 'CSS', icon: SiCss },
      { name: 'React.js', icon: SiReact },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'Redux', icon: SiRedux },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express.js', icon: SiExpress },
      { name: 'REST APIs', icon: Webhook },
      { name: 'Socket.io', icon: SiSocketdotio },
      { name: 'FastAPI', icon: SiFastapi },
    ],
  },
  {
    category: 'Databases and tools',
    items: [
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'Redis', icon: SiRedis },
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Postman', icon: SiPostman },
    ],
  },
  {
    category: 'Core computer science',
    items: [
      { name: 'Data Structures and Algorithms', icon: Binary },
      { name: 'OOP', icon: Boxes },
      { name: 'DBMS', icon: Table2 },
      { name: 'Operating Systems', icon: Cpu },
      { name: 'Computer Networks', icon: Network },
    ],
  },
  {
    category: 'AI and ML',
    items: [
      { name: 'Machine Learning', icon: ChartScatter },
      { name: 'Deep Learning', icon: Layers },
      { name: 'NLP', icon: MessageSquareText },
      { name: 'Generative AI', icon: Sparkles },
      { name: 'Transformers', icon: Workflow },
      { name: 'scikit-learn', icon: SiScikitlearn },
    ],
  },
]

// The main project. It gets its own large layout.
export const featuredProject = {
  id: 'codedojo',
  name: 'CodeDojo',
  tagline: 'A full-stack coding practice platform',
  period: 'Aug to Dec 2026',
  problem:
    "Getting better at DSA takes more than a list of questions. You need somewhere to write code, run it against real test cases, and get a nudge when you're stuck.",
  solution:
    'CodeDojo puts all of that on one page. You write C++, Java or JavaScript in the browser, run it against real test cases, and ask an assistant that already knows which problem you are on.',
  github: 'https://github.com/PranjalRajJha/CodeDojo-fullstack-project',
  live: 'https://codedojo-liart.vercel.app/',
  liveNote:
    'You need a free account to try it. The backend is on a free plan, so the first load can take up to a minute.',
  stack: [
    'React',
    'Node.js',
    'Express',
    'MongoDB',
    'Redis',
    'JWT',
    'Monaco Editor',
    'Judge0',
    'Gemini API',
  ],
  screenshots: [
    {
      label: 'Editor',
      src: '/projects/codedojo-editor.webp',
      alt: 'CodeDojo problem page with the code editor and an accepted run',
    },
    {
      label: 'Problems',
      src: '/projects/codedojo-problems.webp',
      alt: 'CodeDojo problem list with filters and a progress card',
    },
    {
      label: 'AI assistant',
      src: '/projects/codedojo-assistant.webp',
      alt: 'CodeDojo AI assistant explaining time complexity next to the editor',
    },
    {
      label: 'Submissions',
      src: '/projects/codedojo-submissions.webp',
      alt: 'CodeDojo submission history for a problem',
    },
  ],
  features: [
    {
      title: 'Login that can be revoked',
      text: 'JWTs are kept in HTTP-only cookies, with user and admin roles. Logged-out tokens go on a Redis blocklist, so they stop working before they expire.',
    },
    {
      title: 'Protected code execution',
      text: 'Running code is the expensive part, so Redis enforces a short cooldown and a per-minute limit for every user.',
    },
    {
      title: 'Problems that are checked first',
      text: 'The API runs the reference solutions through Judge0 before saving a new problem. If any of them fails, the problem is rejected.',
    },
    {
      title: 'An assistant with context',
      text: 'The Gemini chatbot gets the current problem with every question. If one model is busy or slow, it falls back to the next of three.',
    },
    {
      title: 'Submission history',
      text: 'Every attempt is saved with its code and result, and indexed by user and problem so that history loads quickly.',
    },
    {
      title: 'Validation on both sides',
      text: 'Forms are checked in the browser with Zod, and the sign-up data is validated again on the server.',
    },
  ],
  flowTitle: 'What happens when you press Submit',
  flow: [
    { step: 'Vercel', text: 'forwards the API call to Express on Render, which keeps login cookies first-party.' },
    { step: 'Auth', text: 'verifies the JWT and checks the Redis blocklist.' },
    { step: 'Rate limiter', text: 'checks the cooldown and the per-minute limit.' },
    { step: 'Judge0', text: 'compiles the code and runs it on the hidden test cases.' },
    { step: 'MongoDB', text: 'stores the attempt with its verdict, runtime and memory.' },
  ],
}

// Shown under the project cards. Leave it empty ('') to hide it.
export const demoNote =
  'These three demos run on Streamlit, which puts apps to sleep when nobody is using them. If you see a wake-up button, press it and give the app a minute.'

// To add a project, copy one of these objects and change the values.
//   size: 'wide'  -> full-width card, for the strongest project after CodeDojo
//   size: 'card'  -> half-width card
//   size: 'small' -> one compact row at the end of the section
// Leave out github, live or image if you don't have them yet.
export const projects = [
  {
    name: 'Dropout-Risk Advisor',
    size: 'wide',
    tagline: 'Explainable ML with an AI agent',
    period: 'Dec 2026',
    problem:
      "A risk score on its own doesn't tell a college advisor why a student is struggling or what to do next.",
    solution:
      'An XGBoost model scores each student using only first-semester data. SHAP shows what influenced the score, and a Gemini agent turns that into a three-step support plan.',
    highlights: [
      'About 74% precision and 74% recall for dropouts, on 885 students the model had never seen.',
      'I left out the fee columns even though they scored higher, because they could leak the answer.',
      'The agent passed all 20 automated checks, including prompts that tried to make it report a false score.',
    ],
    stack: ['Python', 'XGBoost', 'SHAP', 'FastAPI', 'Streamlit', 'Gemini API'],
    github: 'https://github.com/PranjalRajJha/Dropout-risk-predictor-and-advisor',
    live: 'https://dropout-risk-predictor-and-advisor-by-pranjal.streamlit.app/',
    image: {
      src: '/projects/dropout-advisor.webp',
      alt: 'Dropout-Risk Advisor showing a risk score and the factors behind it',
    },
  },
  {
    name: 'PromptForge',
    size: 'card',
    tagline: 'Lecture notes to study packs',
    period: 'Nov 2026',
    team: 'Led a team of six',
    problem: 'AI study notes often include facts that were never in the lecture.',
    solution:
      'Three LLM steps extract the facts, write the study pack as structured JSON, then review every item against the original notes.',
    highlights: [
      '48 test runs: four prompt versions on 12 inputs, including garbled text and prompt injection.',
      'Every question carries a short quote from the notes that supports it.',
    ],
    stack: ['Python', 'Streamlit', 'Gemini API'],
    github: 'https://github.com/PranjalRajJha/PromptForge',
    live: 'https://promptforgebypranjal.streamlit.app/',
    image: {
      src: '/projects/promptforge.webp',
      alt: 'PromptForge showing a generated study pack that passed its format check',
    },
  },
  {
    name: 'DFA Minimization Simulator',
    size: 'card',
    tagline: 'Automata theory, step by step',
    period: 'Nov 2026',
    team: 'Led a team of five',
    problem: 'DFA minimization is easy to get wrong on paper, and hard to check.',
    solution:
      'Enter any DFA and watch it shrink, using either table-filling (Myhill-Nerode) or partition refinement (Moore), with state diagrams before and after.',
    highlights: [
      'The JavaScript engine matched a separate Python version on all 400 randomly generated DFAs.',
      'It checks the input, then confirms that the result accepts the same language.',
    ],
    stack: ['JavaScript', 'Python', 'Streamlit'],
    github: 'https://github.com/PranjalRajJha/Dfa-Minimization-Simulator-',
    live: 'https://dfa-minimization-simulator-pranjal-team3.streamlit.app/',
    image: {
      src: '/projects/dfa-simulator.webp',
      alt: 'DFA simulator showing an original seven-state DFA and its minimized version',
    },
  },
  {
    name: 'Swiggy Clone',
    size: 'small',
    solution:
      'A food-ordering front end with 50 restaurants, more than 2,300 dishes, search, a veg filter and a Redux cart. A Node.js script saves the data locally, so it needs no CORS proxy.',
    stack: ['React', 'Redux Toolkit', 'React Router', 'Tailwind CSS'],
    github: 'https://github.com/PranjalRajJha/Swiggy-Clone-',
    live: 'https://swiggy-clone-mu-ten.vercel.app/',
    image: { src: '/projects/swiggy-clone.webp', alt: 'Swiggy Clone restaurant list' },
  },
  {
    // TODO: add your method, results, stack and links, then remove "status".
    name: 'Single-Image Deblurring',
    size: 'small',
    status: 'Details coming soon',
    solution: 'Restoring a sharp image from a single blurred one, using the REDS dataset.',
    stack: [],
  },
]

export const progress = {
  updated: 'December 2026',
  timeline: [
    {
      date: 'Jun 2026',
      title: 'Small front-end apps',
      text: 'A currency converter in plain JavaScript and a random GitHub profile app in React.',
    },
    {
      date: 'Jul 2026',
      title: 'Swiggy Clone',
      text: 'A larger React app, with routing and a Redux cart.',
    },
    {
      date: 'Aug 2026',
      title: 'CodeDojo',
      text: 'Login, problems, code execution, AI chat and video editorials, built in 17 days.',
    },
    {
      date: 'Nov 2026',
      title: 'Two team projects',
      text: 'Led six people on PromptForge and five on the DFA simulator.',
    },
    {
      date: 'Dec 2026',
      title: 'ML, and going live',
      text: 'Trained and shipped the Dropout-Risk Advisor, then redesigned and deployed CodeDojo.',
    },
  ],
  dsa: {
    solved: 59,
    breakdown: '29 easy, 27 medium, 3 hard',
    next: [
      'Reaching 100 problems',
      'Stacks, queues and heaps, then trees and graphs',
      'Spotting the right pattern faster',
    ],
    leetcode: 'https://leetcode.com/u/pranjal_raj_jha/',
    repo: 'https://github.com/PranjalRajJha/dataStructuresAndAlgorithmsPractice',
  },
  tracks: [
    {
      title: 'Full-stack development',
      done: [
        'Built several React apps and a complete MERN platform',
        'Used JWT auth, Redis and third-party APIs in a deployed app',
      ],
      next: ['Advanced backend development', 'Redis, authentication and API architecture in more depth'],
    },
    {
      title: 'AI and ML',
      done: [
        'Worked on NLP, deep learning, multimodal AI and explainable ML',
        'Trained, tested and deployed a prediction model',
      ],
      next: ['Practical AI integrations, such as tool-calling agents and structured output'],
    },
  ],
  learning: [
    'Advanced DSA',
    'System design fundamentals',
    'Software engineering concepts',
    'Production-quality applications',
  ],
}

export const exploring = [
  {
    topic: 'System design',
    question: 'What would CodeDojo need to handle many more users?',
    text: "It's a good way to learn about queues, caching and what breaks first, because I know every part of the app.",
  },
  {
    topic: 'AI integrations',
    question: 'How do you test a feature that gives a different answer each time?',
    text: 'PromptForge and the dropout agent both needed checks around the model. I want to get better at designing them.',
  },
  {
    topic: 'Software engineering',
    question: 'What separates a project from a product?',
    text: 'Tests, logging, error handling and calm deployments. I want to build these habits into each new project.',
  },
]

export const education = {
  university: 'Bennett University, Greater Noida',
  degree: 'B.Tech in Computer Science and Engineering (Artificial Intelligence)',
  graduation: 'Expected graduation: 2028',
  cgpa: 'CGPA: 7.96/10', // set to '' to hide it
  coursework: [
    'Data Structures and Algorithms',
    'Object-Oriented Programming',
    'DBMS',
    'Operating Systems',
    'Computer Networks',
    'Theory of Computation',
  ],
  certificates: [
    {
      name: 'Software Engineering',
      issuer: 'NPTEL, IIT Kharagpur',
      date: 'Oct 2025',
      href: 'https://nptel.ac.in/noc/E_Certificate/NPTEL25CS108S56540073710730108',
    },
    {
      name: 'Developing Soft Skills and Personality (Elite + Gold)',
      issuer: 'NPTEL, IIT Kanpur',
      date: 'Oct 2026',
      href: 'https://nptel.ac.in/verify/NOC-XGPP-W7ET-HG18A',
    },
    {
      name: 'The Bits and Bytes of Computer Networking',
      issuer: 'Google, Coursera',
      date: 'Mar 2026',
      href: 'https://coursera.org/share/493ef9e833399b025ec39e82a68aa6b5',
    },
    {
      name: 'Operating Systems and You: Becoming a Power User',
      issuer: 'Google, Coursera',
      date: 'Mar 2026',
      href: 'https://coursera.org/share/9861a16463e176a618723a916bf6f8e2',
    },
    {
      name: 'CS403: Introduction to Modern Database Systems',
      issuer: 'Saylor Academy',
      date: 'Oct 2025',
      href: 'https://learn.saylor.org/admin/tool/certificate/index.php?code=4186961031PJ',
    },
  ],
}

export const contact = {
  title: "What I'd bring to your team",
  intro:
    "I'm a student, so I'd have things to learn: your codebase, your tools and how your team works. Here is why I think I'd get through that quickly and start being useful.",
  reasons: [
    {
      title: 'I pick things up fast',
      text: 'The first version of CodeDojo went from an empty repo to running code, AI help and video solutions in 17 days.',
    },
    {
      title: 'I finish what I start',
      text: 'Five of my projects are deployed, and the code for each one is public. You can try them right now.',
    },
    {
      title: 'I check my own work',
      text: 'I tested the DFA simulator against a second implementation, and the dropout agent against prompts written to fool it.',
    },
    {
      title: 'I work well with others',
      text: "I've led teams of six and five from an idea to a working demo.",
    },
  ],
}
