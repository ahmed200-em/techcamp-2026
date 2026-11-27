import { BrainCircuit, CodeXml, PenTool } from 'lucide-react'

export const tracks = [
  {
    id: 'web',
    title: 'Web Development',
    description: 'Build a responsive web app from scratch and bring it to life with React.',
    icon: CodeXml,
    topics: ['React', 'Responsive CSS'],
  },
  {
    id: 'design',
    title: 'UI/UX Design',
    description: 'Turn a rough idea into a clickable prototype and test it with real feedback.',
    icon: PenTool,
    topics: ['Figma', 'Usability testing'],
  },
  {
    id: 'data',
    title: 'Data & AI',
    description: 'Explore a dataset with Python and train a simple model to make predictions.',
    icon: BrainCircuit,
    topics: ['Python', 'Machine learning'],
  },
]

export const coaches = [
  {
    name: 'Nadia Benali',
    role: 'Senior Frontend Engineer',
    bio: 'Nadia helps developers turn design ideas into accessible, responsive interfaces.',
    image: 'nadia.webp',
  },
  {
    name: 'Elias Vermeulen',
    role: 'Product Designer',
    bio: 'Elias teaches practical ways to prototype, run usability tests, and act on feedback.',
    image: 'elias.webp',
  },
  {
    name: 'Maya Okafor',
    role: 'Data Scientist',
    bio: 'Maya guides beginners through exploring messy data and building their first model.',
    image: 'maya.webp',
  },
  {
    name: 'Jonas Kim',
    role: 'Developer Advocate',
    bio: 'Jonas runs hands-on workshops and helps new developers debug their first projects.',
    image: 'jonas.webp',
  },
]

export const faqs = [
  {
    question: 'How much does it cost to attend?',
    answer: 'TechCamp is free. Registration covers all three days of workshops, coaching, and project sessions.',
  },
  {
    question: 'Do I need any prior experience?',
    answer: 'All three tracks welcome beginners. Coaches walk through the basics and offer extra challenges for anyone who wants to go further.',
  },
  {
    question: 'What does the schedule look like?',
    answer: 'Sessions run from 9:30 a.m. to 4:30 p.m. Brussels time each day, March 14–16. Start with a guided workshop, build your project with coaching, and share what you made on the final day.',
  },
  {
    question: 'Where is TechCamp taking place?',
    answer: 'The event takes place at Tour & Taxis in Brussels, Belgium.',
  },
  {
    question: 'What should I bring?',
    answer: 'Bring a laptop, its charger, and a water bottle. Your coach will help you set up any tools you need during the first workshop.',
  },
]
