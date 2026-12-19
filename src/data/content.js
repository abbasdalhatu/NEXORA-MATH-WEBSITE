export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Downloads', href: '#downloads' },
  { label: 'About', href: '#about' },
];

export const CHAT_EXAMPLES = [
  {
    id: 'calculus',
    topic: 'Calculus',
    sessionTitle: 'Integration by Parts',
    question:
      'Evaluate ∫ x · e^x dx and show each step clearly.',
    intro:
      'We can solve this integral using integration by parts: ∫ u dv = u·v − ∫ v du.',
    steps: [
      {
        label: 'Step 1 · Choose u and dv',
        detail: 'Let u = x (which simplifies when differentiated) and dv = e^x dx.',
        equation: 'du = dx,   v = ∫ e^x dx = e^x',
      },
      {
        label: 'Step 2 · Substitute into the formula',
        detail: 'Apply ∫ u dv = u·v − ∫ v du with our chosen parts.',
        equation: '∫ x · e^x dx = x · e^x − ∫ e^x dx',
      },
      {
        label: 'Step 3 · Integrate the remaining term and factor',
        detail: 'Evaluate ∫ e^x dx = e^x and add the constant of integration C.',
        equation: '= x · e^x − e^x + C = e^x(x − 1) + C',
      },
    ],
    answer: 'e^x(x − 1) + C',
  },
  {
    id: 'matrices',
    topic: 'Matrices',
    sessionTitle: '2×2 Matrix Inverse',
    question:
      'Find the inverse of A = [[3, 1], [5, 2]] step by step.',
    intro:
      'For a 2×2 matrix [[a, b], [c, d]], the inverse is (1 / det(A)) · [[d, −b], [−c, a]] when det(A) ≠ 0.',
    steps: [
      {
        label: 'Step 1 · Compute the determinant',
        detail: 'Calculate det(A) = a·d − b·c.',
        equation: 'det(A) = (3)(2) − (1)(5) = 6 − 5 = 1',
      },
      {
        label: 'Step 2 · Form the adjugate matrix',
        detail: 'Swap the main diagonal entries and negate the off-diagonal entries.',
        equation: 'adj(A) = [[2, −1], [−5, 3]]',
      },
      {
        label: 'Step 3 · Multiply by 1 / det(A)',
        detail: 'Since det(A) = 1, dividing leaves the adjugate unchanged.',
        equation: 'A⁻¹ = (1 / 1) · [[2, −1], [−5, 3]]',
      },
    ],
    answer: 'A⁻¹ = [[2, −1], [−5, 3]]',
  },
  {
    id: 'probability',
    topic: 'Probability',
    sessionTitle: 'Bayes’ Theorem',
    question:
      'If P(A) = 0.3, P(B|A) = 0.8, and P(B|A′) = 0.2, find P(A|B).',
    intro:
      'Use Bayes’ theorem together with the law of total probability to find P(B) and then P(A|B).',
    steps: [
      {
        label: 'Step 1 · Find P(A′)',
        detail: 'The complement probability is 1 − P(A).',
        equation: 'P(A′) = 1 − 0.3 = 0.7',
      },
      {
        label: 'Step 2 · Compute total probability P(B)',
        detail: 'Combine both conditional branches: P(B) = P(B|A)P(A) + P(B|A′)P(A′).',
        equation: 'P(B) = (0.8)(0.3) + (0.2)(0.7) = 0.24 + 0.14 = 0.38',
      },
      {
        label: 'Step 3 · Apply Bayes’ theorem',
        detail: 'Divide the joint probability P(B|A)P(A) by P(B).',
        equation: 'P(A|B) = 0.24 / 0.38 = 12 / 19 ≈ 0.6316',
      },
    ],
    answer: '12 / 19  (≈ 0.6316)',
  },
];

export const FEATURES = [
  {
    id: 'offline',
    icon: 'WifiOff',
    title: 'Completely Offline',
    description:
      'Solve mathematics without depending on cloud AI services. Work reliably on laptops or desktops even without an internet connection.',
  },
  {
    id: 'privacy',
    icon: 'ShieldCheck',
    title: 'Privacy First',
    description:
      'Your prompts and mathematical work can stay on your local computer, keeping personal study notes and research off external servers.',
  },
  {
    id: 'step-by-step',
    icon: 'ListChecks',
    title: 'Step-by-Step Solutions',
    description:
      'Understand how answers are obtained with structured derivations that break problems down into clear intermediate steps.',
  },
  {
    id: 'topics',
    icon: 'Sigma',
    title: 'Multiple Mathematics Topics',
    description:
      'Algebra, calculus, matrices, probability, statistics, and more—organized in a clean workspace built for mathematical reasoning.',
  },
  {
    id: 'no-api',
    icon: 'KeyRound',
    title: 'No Cloud API Required',
    description:
      'No API key or online AI subscription required for local inference. Install once and use NEXORA-MATH without recurring token bills.',
  },
  {
    id: 'llama-cpp',
    icon: 'Cpu',
    title: 'Local Performance',
    description:
      'Powered by the llama.cpp inference engine to run mathematical language models directly on local hardware.',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '1',
    icon: 'Download',
    title: 'Download NEXORA-MATH.',
    description:
      'Grab the release package for your operating system from the Downloads section below.',
  },
  {
    step: '2',
    icon: 'FolderArchive',
    title: 'Extract the package and run the setup script.',
    description:
      'Unpack the archive locally and run the included setup script to prepare the local environment and model files.',
  },
  {
    step: '3',
    icon: 'Sparkles',
    title: 'Start NEXORA and solve mathematics offline.',
    description:
      'Launch the NEXORA-MATH interface, enter your equation or problem, and follow the step-by-step explanation offline.',
  },
];
