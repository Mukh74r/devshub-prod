import { Hackathon, User, Team, Submission, Announcement, NotificationItem } from '@/types';

export const INITIAL_USERS: User[] = [
  {
    id: 'user-1',
    name: 'Alex Chen',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    email: 'alex.chen@devshub.io',
    role: 'participant',
    headline: 'Full Stack & AI Engineer | Building autonomous workflow agents',
    skills: ['Next.js', 'TypeScript', 'Python', 'LangChain', 'TailwindCSS', 'PostgreSQL'],
    githubUrl: 'https://github.com/alexchen',
    linkedinUrl: 'https://linkedin.com/in/alexchen',
    portfolioUrl: 'https://alexchen.dev',
    location: 'San Francisco, CA',
    hackathonsCount: 8,
    winsCount: 3,
  },
  {
    id: 'user-2',
    name: 'Sarah Jenkins',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    email: 'sarah.j@devshub.io',
    role: 'organizer',
    headline: 'Head of Developer Ecosystem & Global Hackathon Program Manager',
    skills: ['Community Leadership', 'Developer Relations', 'Event Strategy', 'Partnerships'],
    githubUrl: 'https://github.com/sarahjenkins',
    linkedinUrl: 'https://linkedin.com/in/sarahjenkins',
    location: 'New York, NY',
    hackathonsCount: 24,
    winsCount: 0,
  },
  {
    id: 'user-3',
    name: 'Dr. Marcus Vance',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    email: 'm.vance@ai-institute.org',
    role: 'judge',
    headline: 'Principal AI Scientist & Venture Partner at Matrix Ventures',
    skills: ['Machine Learning', 'LLM Alignment', 'System Architecture', 'Venture Evaluation'],
    githubUrl: 'https://github.com/marcusvance',
    linkedinUrl: 'https://linkedin.com/in/marcusvance',
    location: 'Boston, MA',
    hackathonsCount: 15,
    winsCount: 5,
  },
  {
    id: 'user-4',
    name: 'Elena Rostova',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    email: 'elena.r@web3foundry.tech',
    role: 'participant',
    headline: 'Smart Contract Architect & ZK-Proofs Specialist',
    skills: ['Solidity', 'Rust', 'Circom', 'Go', 'Next.js'],
    githubUrl: 'https://github.com/elenarostova',
    location: 'Berlin, Germany',
    hackathonsCount: 6,
    winsCount: 2,
  },
  {
    id: 'user-5',
    name: 'David Kim',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    email: 'david@kimtech.co',
    role: 'judge',
    headline: 'Founding Engineer at CloudScale AI | ex-Google Cloud',
    skills: ['Distributed Systems', 'Kubernetes', 'FastAPI', 'Rust', 'DevOps'],
    githubUrl: 'https://github.com/davidkim',
    location: 'Seattle, WA',
    hackathonsCount: 12,
    winsCount: 4,
  }
];

export const INITIAL_HACKATHONS: Hackathon[] = [
  {
    id: 'hack-agentic-ai-2026',
    title: 'Global Agentic AI Hackathon 2026',
    slug: 'global-agentic-ai-2026',
    tagline: 'Build autonomous multi-agent systems that solve real-world industry challenges.',
    description: `Welcome to the world's premier online hackathon dedicated to autonomous AI agents, tool-augmented reasoning, and multi-agent collaboration frameworks. 

Whether you're building personal autonomous research agents, autonomous code refactoring assistants, multimodal voice agents, or domain-specialized agents for healthcare, legal, or finance—this hackathon provides $75,000 in cash prizes, GPU compute credits, and direct introductions to top venture investors.

Participants will have access to exclusive API credits from OpenAI, Anthropic, Gemini, Groq, and Pinecone, alongside daily technical workshops led by pioneers in autonomous AI architecture.`,
    bannerImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80',
    logoImage: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?w=200&auto=format&fit=crop&q=80',
    organizer: {
      id: 'org-devshub',
      name: 'DevsHub Global Foundation & AI Alliance',
      logo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&auto=format&fit=crop&q=80',
      verified: true,
    },
    mode: 'online',
    startDate: '2026-08-10T00:00:00Z',
    endDate: '2026-08-25T23:59:59Z',
    submissionDeadline: '2026-08-23T23:59:59Z',
    status: 'active',
    totalPrizePool: 75000,
    currency: 'USD',
    featured: true,
    tags: ['AI Agents', 'LLMs', 'Python', 'Next.js', 'Autonomous Systems', 'LangChain'],
    participantsCount: 1420,
    teamsCount: 310,
    submissionsCount: 84,
    tracks: [
      {
        id: 'track-ai-devtools',
        name: 'Agentic Developer Tools',
        description: 'Autonomous agents for automated testing, debugging, code migration, and intelligent DevOps orchestration.',
        iconName: 'Code2',
        prizePool: 25000,
        color: 'from-blue-500 to-indigo-600',
      },
      {
        id: 'track-ai-healthcare',
        name: 'Healthcare & Science Intelligence',
        description: 'Agents assisting clinical diagnosis pipelines, bioinformatics data analysis, and medical research synthesis.',
        iconName: 'Stethoscope',
        prizePool: 20000,
        color: 'from-emerald-500 to-teal-600',
      },
      {
        id: 'track-ai-finance',
        name: 'Autonomous Finance & Market Analysis',
        description: 'Autonomous financial intelligence agents, portfolio risk forecasting, and automated compliance auditing.',
        iconName: 'TrendingUp',
        prizePool: 15000,
        color: 'from-amber-500 to-orange-600',
      },
      {
        id: 'track-ai-open',
        name: 'Open Innovation & Creative Workflows',
        description: 'Wildcard track for novel agent interactions, multimodal gaming, voice companions, and creative automation.',
        iconName: 'Sparkles',
        prizePool: 15000,
        color: 'from-purple-500 to-pink-600',
      }
    ],
    prizes: [
      {
        id: 'prize-grand',
        title: 'Grand Champion — Overall Best Agent',
        amount: 30000,
        currency: 'USD',
        type: 'grand',
        description: 'Awarded to the most innovative, impactful, and technically sophisticated autonomous agent system.'
      },
      {
        id: 'prize-runner',
        title: 'First Runner Up',
        amount: 15000,
        currency: 'USD',
        type: 'runner_up',
        description: 'Second place overall team with exceptional product polish and deep technical execution.'
      },
      {
        id: 'prize-devtools',
        title: 'Best Developer Tool Agent',
        amount: 10000,
        currency: 'USD',
        type: 'track',
        description: 'Top submission solving real software developer productivity bottlenecks.'
      },
      {
        id: 'prize-healthcare',
        title: 'Healthcare Innovation Bounty',
        amount: 8000,
        currency: 'USD',
        type: 'track',
        description: 'Top submission accelerating medical data processing or researcher workflows.'
      },
      {
        id: 'prize-community',
        title: 'Community Choice Award',
        amount: 5000,
        currency: 'USD',
        type: 'community',
        description: 'Voted by hackathon participants and the global developer community.'
      },
      {
        id: 'prize-sponsor-groq',
        title: 'Fastest Inference Bounty (Powered by Groq)',
        amount: 7000,
        currency: 'USD',
        type: 'special',
        sponsor: 'Groq & Pinecone',
        description: 'Best ultra-low latency real-time agent architecture powered by LPU inference.'
      }
    ],
    timeline: [
      {
        id: 'time-1',
        title: 'Registrations Open & Team Matchmaking',
        date: 'Aug 1, 2026',
        time: '10:00 AM UTC',
        description: 'Sign up, explore project tracks, and connect with teammates worldwide.',
        completed: true,
        active: false,
      },
      {
        id: 'time-2',
        title: 'Hacking Kickoff & Opening Ceremony Live Stream',
        date: 'Aug 10, 2026',
        time: '02:00 PM UTC',
        description: 'Keynotes, API key distributions, and starter kit walkthroughs.',
        completed: true,
        active: false,
      },
      {
        id: 'time-3',
        title: 'Midway Check-in & Architecture Mentorship AMA',
        date: 'Aug 17, 2026',
        time: '04:00 PM UTC',
        description: 'Live 1-on-1 feedback sessions with AI researchers and senior architects.',
        completed: false,
        active: true,
      },
      {
        id: 'time-4',
        title: 'Project Submission Deadline (Hard Stop)',
        date: 'Aug 23, 2026',
        time: '11:59 PM UTC',
        description: 'Submit your GitHub repository, live demo link, and 2-minute video pitch.',
        completed: false,
        active: false,
      },
      {
        id: 'time-5',
        title: 'Live Judging Round & Rubric Scoring',
        date: 'Aug 24, 2026',
        time: 'All Day',
        description: 'Panel evaluation by industry leaders and automated rubric assessment.',
        completed: false,
        active: false,
      },
      {
        id: 'time-6',
        title: 'Grand Finale Demo Day & Winner Announcements',
        date: 'Aug 25, 2026',
        time: '06:00 PM UTC',
        description: 'Top 10 teams present live on stream; $75,000 in prizes awarded.',
        completed: false,
        active: false,
      }
    ],
    judges: [
      {
        id: 'judge-1',
        name: 'Dr. Marcus Vance',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        title: 'Principal AI Scientist',
        company: 'Matrix Ventures / ex-Stanford AI Lab',
        bio: 'Leading researcher in autonomous agent reflection, reasoning models, and multi-agent coordination.'
      },
      {
        id: 'judge-2',
        name: 'David Kim',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
        title: 'Founding Engineer',
        company: 'CloudScale AI',
        bio: 'Distributed systems architect specialized in high-concurrency LLM inference and edge agents.'
      },
      {
        id: 'judge-3',
        name: 'Amara Okafor',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        title: 'VP of Product AI',
        company: 'NextGen Systems',
        bio: 'Over 12 years scaling developer platforms and developer-facing AI agents.'
      }
    ],
    rubric: [
      {
        id: 'rubric-innovation',
        name: 'Innovation & Originality',
        description: 'How unique and groundbreaking is the agent concept and architecture?',
        weight: 25,
        maxScore: 10,
      },
      {
        id: 'rubric-execution',
        name: 'Technical Execution & Reliability',
        description: 'Code quality, error handling, tool-use stability, and architectural maturity.',
        weight: 25,
        maxScore: 10,
      },
      {
        id: 'rubric-impact',
        name: 'Real-World Utility & Business Value',
        description: 'Does the project solve a real, high-value problem for users or industries?',
        weight: 20,
        maxScore: 10,
      },
      {
        id: 'rubric-ux',
        name: 'User Experience & Interface Polish',
        description: 'Ease of use, responsiveness, intuitive interaction models, and feedback clarity.',
        weight: 15,
        maxScore: 10,
      },
      {
        id: 'rubric-presentation',
        name: 'Demo Video & Documentation Clarity',
        description: 'Clear walkthrough, reproducible setup, and concise presentation of outcomes.',
        weight: 15,
        maxScore: 10,
      }
    ],
    sponsors: [
      { name: 'OpenAI', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg', tier: 'Platinum', url: 'https://openai.com' },
      { name: 'Anthropic', logo: 'https://upload.wikimedia.org/wikipedia/commons/7/78/Anthropic_logo.svg', tier: 'Platinum', url: 'https://anthropic.com' },
      { name: 'Vercel', logo: 'https://assets.vercel.com/image/upload/v1588805858/repositories/vercel/logo.png', tier: 'Gold', url: 'https://vercel.com' },
      { name: 'Pinecone', logo: 'https://www.vectorsearch.dev/static/images/pinecone.png', tier: 'Gold', url: 'https://pinecone.io' },
      { name: 'Supabase', logo: 'https://supabase.com/brand-assets/supabase-logo-icon.png', tier: 'Silver', url: 'https://supabase.com' }
    ],
    faqs: [
      {
        question: 'Who can participate in this hackathon?',
        answer: 'Anyone from anywhere in the world! Whether you are a student, hobbyist, professional software engineer, or AI researcher, participation is 100% free and open to all.'
      },
      {
        question: 'What is the maximum team size?',
        answer: 'You can participate solo or in teams of up to 4 members. You can find teammates via the "Find Teammates" tab on this hackathon page.'
      },
      {
        question: 'What are the submission requirements?',
        answer: 'A public GitHub repository with open source or inspectable code, a working live demo URL (or detailed walkthrough simulation), and a 2-3 minute video demonstration.'
      },
      {
        question: 'Can I submit a project started before the hackathon?',
        answer: 'All core project code and agent logic must be written during the hackathon period. You may use pre-existing open-source libraries, APIs, models, and boilerplate templates.'
      }
    ],
    rules: [
      'All code must be original work created during the hackathon timeline.',
      'Teams must not exceed 4 members.',
      'Submission must include working code repository and accessible demo video.',
      'Harassment, offensive content, or plagiarism results in immediate disqualification.',
      'Decisions made by the panel of judges are final and binding.'
    ],
    requirements: [
      'Working demo URL or video recording displaying end-to-end functionality',
      'Public GitHub repository with clear README setup instructions',
      'Detailed project overview and breakdown of tech stack used',
      'Opt-in to respective track and sponsor prize categories'
    ],
    starterKits: [
      {
        title: 'Next.js 16 + LangChain Agent Starter',
        url: 'https://github.com/devshub-community/agentic-nextjs-starter',
        description: 'Complete boilerplate with streaming agent UI, tool calling, and vector memory integration.',
        tags: ['Next.js', 'LangChain', 'TypeScript']
      },
      {
        title: 'FastAPI + Python Multi-Agent Swarm Template',
        url: 'https://github.com/devshub-community/fastapi-multiagent-swarm',
        description: 'Async Python multi-agent orchestration setup with Redis message broker and background tasks.',
        tags: ['Python', 'FastAPI', 'Redis']
      },
      {
        title: 'MCP Server & Client SDK Kit',
        url: 'https://github.com/devshub-community/mcp-toolkit-starter',
        description: 'Preconfigured Model Context Protocol server for connecting agent tools to local databases.',
        tags: ['MCP', 'Node.js', 'TypeScript']
      }
    ]
  },
  {
    id: 'hack-web3-sovereign-2026',
    title: 'Web3 Sovereign Builders World Cup',
    slug: 'web3-sovereign-builders-world-cup',
    tagline: 'Architect decentralized protocols, zero-knowledge privacy tooling, and on-chain apps.',
    description: `Join thousands of Web3 engineers building censorship-resistant protocols, ZK verification systems, cross-chain liquidity networks, and next-gen decentralized consumer experiences. Featuring bounties from Ethereum, Solana, Arbitrum, and Polygon foundations.`,
    bannerImage: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1200&auto=format&fit=crop&q=80',
    logoImage: 'https://images.unsplash.com/photo-1622979135225-d2ba269bc1df?w=200&auto=format&fit=crop&q=80',
    organizer: {
      id: 'org-web3all',
      name: 'Decentralized Builders Guild',
      logo: 'https://images.unsplash.com/photo-1622979135225-d2ba269bc1df?w=100&auto=format&fit=crop&q=80',
      verified: true,
    },
    mode: 'online',
    startDate: '2026-09-01T00:00:00Z',
    endDate: '2026-09-20T23:59:59Z',
    submissionDeadline: '2026-09-18T23:59:59Z',
    status: 'registration_open',
    totalPrizePool: 120000,
    currency: 'USDC',
    featured: true,
    tags: ['Solidity', 'Rust', 'Zero Knowledge', 'DeFi', 'Smart Contracts', 'Web3'],
    participantsCount: 2310,
    teamsCount: 512,
    submissionsCount: 140,
    tracks: [
      {
        id: 'track-zk',
        name: 'Zero-Knowledge & Privacy Protocols',
        description: 'Scalable ZK-SNARK identity, private voting, and verifiable off-chain computation.',
        iconName: 'ShieldCheck',
        prizePool: 40000,
        color: 'from-purple-500 to-indigo-600',
      },
      {
        id: 'track-defi',
        name: 'DeFi Primitives & Risk Hedging',
        description: 'Novel AMM algorithms, non-custodial lending pools, and cross-chain yield aggregators.',
        iconName: 'Coins',
        prizePool: 40000,
        color: 'from-amber-500 to-yellow-600',
      },
      {
        id: 'track-consumer',
        name: 'On-Chain Consumer Social & Gaming',
        description: 'Decentralized social graphs, gasless mobile onboarding, and provably fair game engines.',
        iconName: 'Gamepad2',
        prizePool: 40000,
        color: 'from-cyan-500 to-blue-600',
      }
    ],
    prizes: [
      {
        id: 'prize-w3-grand',
        title: 'Sovereign Grand Trophy',
        amount: 50000,
        currency: 'USDC',
        type: 'grand',
        description: 'Best overall decentralized protocol with live testnet deployment.'
      },
      {
        id: 'prize-w3-zk',
        title: 'Best ZK Application',
        amount: 25000,
        currency: 'USDC',
        type: 'track',
        description: 'Most innovative implementation of zero-knowledge cryptography.'
      },
      {
        id: 'prize-w3-defi',
        title: 'DeFi Alpha Bounty',
        amount: 25000,
        currency: 'USDC',
        type: 'track',
        description: 'Top financial primitive with audited math and liquidity simulations.'
      },
      {
        id: 'prize-w3-community',
        title: 'Community Governance Pick',
        amount: 20000,
        currency: 'USDC',
        type: 'community',
        description: 'Voted on-chain by verified developer token holders.'
      }
    ],
    timeline: [
      {
        id: 'time-w3-1',
        title: 'Early Registration & Ideation',
        date: 'Aug 15, 2026',
        time: '12:00 PM UTC',
        description: 'Sign up and get access to private testnet faucet & RPC endpoints.',
        completed: true,
        active: true,
      },
      {
        id: 'time-w3-2',
        title: 'Hacking Sprint Begins',
        date: 'Sep 1, 2026',
        time: '00:00 UTC',
        description: 'Smart contracts deployment period opens.',
        completed: false,
        active: false,
      }
    ],
    judges: [
      {
        id: 'judge-w3-1',
        name: 'Satoshi Nakamoto Protocol Guild',
        title: 'Lead Cryptographer',
        company: 'Ethereum Foundation',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        bio: 'Core contributor to EVM rollups and ZK verifiable computation.'
      }
    ],
    rubric: [
      {
        id: 'rub-w3-1',
        name: 'Cryptographic Soundness',
        description: 'Mathematical correctness, security audit posture, and smart contract resilience.',
        weight: 35,
        maxScore: 10
      },
      {
        id: 'rub-w3-2',
        name: 'Decentralization & Censorship Resistance',
        description: 'No single point of failure or admin backdoor privileges.',
        weight: 35,
        maxScore: 10
      },
      {
        id: 'rub-w3-3',
        name: 'User Experience & Gas Efficiency',
        description: 'Low transaction overhead and smooth wallet interaction.',
        weight: 30,
        maxScore: 10
      }
    ],
    sponsors: [
      { name: 'Ethereum', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Ethereum_logo_2014.svg', tier: 'Platinum', url: 'https://ethereum.org' },
      { name: 'Solana', logo: 'https://solana.com/src/img/branding/solanaLogoMark.svg', tier: 'Gold', url: 'https://solana.com' }
    ],
    faqs: [
      {
        question: 'Which testnets are supported?',
        answer: 'Ethereum Sepolia, Arbitrum Sepolia, Polygon Amoy, and Solana Devnet are all eligible.'
      },
      {
        question: 'Is smart contract verification required?',
        answer: 'Yes, all contracts must have verified source code on the respective explorer.'
      }
    ],
    rules: [
      'All smart contracts must be verifiable on public block explorers.',
      'Teams must not use audited proprietary code without open-source license disclosure.',
      'Frontends must be accessible via IPFS, Arweave, or Vercel.'
    ],
    requirements: [
      'Deployed contract address with verified code',
      'GitHub repository with unit tests (>80% test coverage recommended)',
      'Working dApp frontend or CLI test suite'
    ],
    starterKits: [
      {
        title: 'Foundry + Next.js Web3 Starter Kit',
        url: 'https://github.com/devshub-community/foundry-web3-starter',
        description: 'Hardened smart contract template with deployment scripts and wagmi React hooks.',
        tags: ['Solidity', 'Foundry', 'Wagmi']
      }
    ]
  },
  {
    id: 'hack-climate-greentech-2026',
    title: 'EarthPulse: Climate & CleanEnergy TechSprint',
    slug: 'earthpulse-climate-cleantech-2026',
    tagline: 'Engineering software solutions for carbon accounting, grid optimization, and biodiversity tracking.',
    description: `EarthPulse is a global virtual hackathon bringing together software engineers, data scientists, and climate activists to create open-source tools for environmental intelligence, renewable energy forecasting, and sustainable supply chains.`,
    bannerImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&auto=format&fit=crop&q=80',
    logoImage: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=200&auto=format&fit=crop&q=80',
    organizer: {
      id: 'org-earthpulse',
      name: 'Open Climate Foundation',
      logo: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=100&auto=format&fit=crop&q=80',
      verified: true,
    },
    mode: 'online',
    startDate: '2026-09-15T00:00:00Z',
    endDate: '2026-09-30T23:59:59Z',
    submissionDeadline: '2026-09-28T23:59:59Z',
    status: 'upcoming',
    totalPrizePool: 50000,
    currency: 'USD',
    featured: false,
    tags: ['ClimateTech', 'IoT', 'Data Science', 'Satellite Data', 'Python', 'Green Energy'],
    participantsCount: 890,
    teamsCount: 180,
    submissionsCount: 0,
    tracks: [
      {
        id: 'track-grid',
        name: 'Smart Grid & Renewable Storage',
        description: 'Algorithms for load balancing, solar battery management, and microgrid coordination.',
        iconName: 'Zap',
        prizePool: 20000,
        color: 'from-emerald-500 to-green-600',
      },
      {
        id: 'track-carbon',
        name: 'Automated Carbon Footprint Auditing',
        description: 'Transparent Scope 1-3 carbon tracking APIs with verifiable proof mechanisms.',
        iconName: 'Leaf',
        prizePool: 15000,
        color: 'from-teal-500 to-cyan-600',
      },
      {
        id: 'track-biodiversity',
        name: 'Satellite & Wildlife Biodiversity AI',
        description: 'Computer vision models tracking deforestation, marine life, and wildfire prevention.',
        iconName: 'Globe',
        prizePool: 15000,
        color: 'from-blue-500 to-emerald-600',
      }
    ],
    prizes: [
      {
        id: 'prize-earth-1',
        title: 'Planetary Impact Grand Prize',
        amount: 25000,
        currency: 'USD',
        type: 'grand',
        description: 'Highest impact computational model with demonstrable carbon reduction potential.'
      },
      {
        id: 'prize-earth-2',
        title: 'Open Data Earth Award',
        amount: 15000,
        currency: 'USD',
        type: 'track',
        description: 'Best open-source dataset, analysis API, or public satellite visualization tool.'
      },
      {
        id: 'prize-earth-3',
        title: 'Community Green Choice',
        amount: 10000,
        currency: 'USD',
        type: 'community',
        description: 'Most popular grassroots climate solution voted by developers.'
      }
    ],
    timeline: [
      {
        id: 'time-ep-1',
        title: 'Team Formation & Satellite API Access',
        date: 'Sep 15, 2026',
        time: '09:00 UTC',
        description: 'Workshops on Sentinel-2 and ESA earth observation datasets.',
        completed: false,
        active: true
      },
      {
        id: 'time-ep-2',
        title: 'Final Project Submission Deadline',
        date: 'Sep 28, 2026',
        time: '23:59 UTC',
        description: 'Submission portal closes.',
        completed: false,
        active: false
      }
    ],
    judges: [
      {
        id: 'judge-climate-1',
        name: 'Dr. Elena Rostova',
        title: 'Chief Climate Scientist',
        company: 'Global Geospatial Lab',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
        bio: 'Remote sensing specialist and IPCC working group advisor.'
      }
    ],
    rubric: [
      {
        id: 'rub-ep-1',
        name: 'Environmental Significance',
        description: 'Measurable climate impact and alignment with UN Sustainable Development Goals.',
        weight: 40,
        maxScore: 10
      },
      {
        id: 'rub-ep-2',
        name: 'Data Science Rigor',
        description: 'Proper training methodology, model evaluation, and dataset integrity.',
        weight: 35,
        maxScore: 10
      },
      {
        id: 'rub-ep-3',
        name: 'Open Source Reproducibility',
        description: 'Clear documentation, permissively licensed code, and easy setup instructions.',
        weight: 25,
        maxScore: 10
      }
    ],
    sponsors: [
      { name: 'Copernicus EU', logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Copernicus_logo.svg', tier: 'Platinum', url: 'https://copernicus.eu' },
      { name: 'Planet Labs', logo: 'https://upload.wikimedia.org/wikipedia/commons/3/3b/Planet_Labs_logo.svg', tier: 'Gold', url: 'https://planet.com' }
    ],
    faqs: [
      {
        question: 'Are free satellite imagery APIs provided?',
        answer: 'Yes! Registered teams receive free access keys to planetary satellite feeds and weather APIs.'
      },
      {
        question: 'Can hardware IoT sensor prototypes participate?',
        answer: 'Yes, IoT prototypes with simulator feeds or live MQTT streaming are highly encouraged!'
      }
    ],
    rules: [
      'All datasets used must be properly cited and conform to copyright licenses.',
      'Models must be runnable on open standard runtimes (PyTorch, ONNX, TensorFlow).',
      'Team members can collaborate across any time zone.'
    ],
    requirements: [
      'Interactive dashboard or public API endpoint',
      'GitHub repository with open-source license (MIT, Apache 2.0, AGPL)',
      'Data provenance summary explaining data sources'
    ],
    starterKits: [
      {
        title: 'Geospatial Python + Jupyter Starter',
        url: 'https://github.com/devshub-community/earth-observation-python',
        description: 'Pre-baked environment with GDAL, Rasterio, Shapely, and PyTorch geospatial loaders.',
        tags: ['Python', 'PyTorch', 'GeoTIFF']
      }
    ]
  },
  {
    id: 'hack-fintech-surge-2026',
    title: 'FinTech Velocity: Next-Gen Payments & Fraud Defense',
    slug: 'fintech-velocity-payments-fraud-2026',
    tagline: 'Modern payment rails, real-time AML anomaly detection, and embedded banking UX.',
    description: `Build high-speed, compliant, and fraud-resistant financial infrastructure for the next billion digital users. Supported by global banking APIs and payment networks.`,
    bannerImage: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=1200&auto=format&fit=crop&q=80',
    logoImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=200&auto=format&fit=crop&q=80',
    organizer: {
      id: 'org-fintech',
      name: 'Global Fintech Ventures',
      logo: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=100&auto=format&fit=crop&q=80',
      verified: true,
    },
    mode: 'online',
    startDate: '2026-07-01T00:00:00Z',
    endDate: '2026-07-20T23:59:59Z',
    submissionDeadline: '2026-07-18T23:59:59Z',
    status: 'ended',
    totalPrizePool: 60000,
    currency: 'USD',
    featured: false,
    tags: ['FinTech', 'Payments', 'Security', 'FastAPI', 'Fraud Detection', 'React'],
    participantsCount: 1650,
    teamsCount: 420,
    submissionsCount: 128,
    tracks: [
      {
        id: 'track-ft-payments',
        name: 'Instant Cross-Border Settlement',
        description: 'Sub-second multi-currency settlement rails with zero fees for SMBs.',
        iconName: 'CreditCard',
        prizePool: 30000,
        color: 'from-blue-600 to-indigo-600'
      },
      {
        id: 'track-ft-fraud',
        name: 'AI Anti-Money Laundering & Graph Fraud Defense',
        description: 'Real-time transaction anomaly detection powered by graph neural networks.',
        iconName: 'ShieldAlert',
        prizePool: 30000,
        color: 'from-rose-500 to-amber-600'
      }
    ],
    prizes: [
      {
        id: 'prize-ft-grand',
        title: 'FinTech Velocity Champion',
        amount: 30000,
        currency: 'USD',
        type: 'grand',
        description: 'Top overall financial application with bank-grade security and audited compliance.'
      },
      {
        id: 'prize-ft-runner',
        title: 'Runner Up Excellence',
        amount: 20000,
        currency: 'USD',
        type: 'track',
        description: 'Outstanding technical implementation and merchant UX.'
      },
      {
        id: 'prize-ft-security',
        title: 'Best Security & Fraud Defense Architecture',
        amount: 10000,
        currency: 'USD',
        type: 'special',
        description: 'Highest score in cryptographic protection, zero trust, and synthetic identity prevention.'
      }
    ],
    timeline: [
      {
        id: 'time-ft-1',
        title: 'Hacking Period Completed',
        date: 'Jul 18, 2026',
        time: '23:59 UTC',
        description: 'Submissions closed for evaluations.',
        completed: true,
        active: false
      },
      {
        id: 'time-ft-2',
        title: 'Winners Crowned',
        date: 'Jul 20, 2026',
        time: '18:00 UTC',
        description: 'Grand prize and runner up awards distributed.',
        completed: true,
        active: false
      }
    ],
    judges: [
      {
        id: 'judge-ft-1',
        name: 'David Sterling',
        title: 'VP of Payments Engineering',
        company: 'Velocity Capital',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
        bio: 'Specialist in high-throughput ISO 20022 message processing.'
      }
    ],
    rubric: [
      {
        id: 'rub-ft-1',
        name: 'Security & Regulatory Compliance',
        description: 'PCI-DSS, KYC/AML mock compliance, data encryption at rest and in transit.',
        weight: 40,
        maxScore: 10
      },
      {
        id: 'rub-ft-2',
        name: 'Transaction Throughput & Latency',
        description: 'Performance under concurrency and stress testing.',
        weight: 35,
        maxScore: 10
      },
      {
        id: 'rub-ft-3',
        name: 'Developer & Customer Experience',
        description: 'API SDK ergonomics and checkout UI polish.',
        weight: 25,
        maxScore: 10
      }
    ],
    sponsors: [
      { name: 'Stripe', logo: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg', tier: 'Platinum', url: 'https://stripe.com' },
      { name: 'Plaid', logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Plaid_logo.svg', tier: 'Gold', url: 'https://plaid.com' }
    ],
    faqs: [
      {
        question: 'Are mock banking sandbox APIs supplied?',
        answer: 'Yes, mock sandbox environments for Plaid and Stripe are available in the starter kit.'
      }
    ],
    rules: [
      'No actual live customer financial credentials or real cards may be used.',
      'All transactions must use simulated or testnet tokens.'
    ],
    requirements: [
      'Working checkout or AML fraud dashboard',
      'GitHub repository with unit and integration tests',
      'Architecture design document explaining security measures'
    ],
    starterKits: [
      {
        title: 'FastAPI + Next.js FinTech Sandbox Kit',
        url: 'https://github.com/devshub-community/fintech-sandbox-starter',
        description: 'Full stack starter with synthetic bank transaction generator and fraud graph visualizer.',
        tags: ['FastAPI', 'Next.js', 'Stripe Mock']
      }
    ]
  }
];

export const INITIAL_TEAMS: Team[] = [
  {
    id: 'team-agentflow',
    hackathonId: 'hack-agentic-ai-2026',
    name: 'AgentFlow Core',
    tagline: 'Self-orchestrating multi-agent swarm for automated pull request review and security remediation.',
    leaderId: 'user-1',
    members: [
      {
        userId: 'user-1',
        name: 'Alex Chen',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        role: 'Team Lead & Backend Agent Architect',
        isLeader: true,
      },
      {
        userId: 'user-4',
        name: 'Elena Rostova',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
        role: 'Smart Contract & Verification Engineer',
      }
    ],
    openRoles: ['Frontend / UI/UX Designer', 'DevOps / Infra Specialist'],
    neededSkills: ['TailwindCSS', 'React', 'Figma', 'Docker'],
    isLookingForMembers: true,
    submissionId: 'sub-1',
    createdAt: '2026-08-11T14:30:00Z'
  },
  {
    id: 'team-mediscan',
    hackathonId: 'hack-agentic-ai-2026',
    name: 'MediScan Swarm',
    tagline: 'Autonomous triage and clinical trial matching agent with HIPAA-grade zero-trust privacy.',
    leaderId: 'user-4',
    members: [
      {
        userId: 'user-4',
        name: 'Elena Rostova',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
        role: 'Lead ML Researcher',
        isLeader: true,
      }
    ],
    openRoles: ['Full-Stack Developer', 'Medical Data Annotator'],
    neededSkills: ['Next.js', 'Python', 'FastAPI', 'PostgreSQL'],
    isLookingForMembers: true,
    submissionId: 'sub-2',
    createdAt: '2026-08-12T09:15:00Z'
  },
  {
    id: 'team-finpilot',
    hackathonId: 'hack-agentic-ai-2026',
    name: 'FinPilot AI',
    tagline: 'Autonomous market sentiment scanner and SEC 10-K report reasoning engine.',
    leaderId: 'user-5',
    members: [
      {
        userId: 'user-5',
        name: 'David Kim',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
        role: 'System Architect',
        isLeader: true,
      }
    ],
    openRoles: ['Financial Analyst / Prompt Engineer'],
    neededSkills: ['Python', 'Quantitative Finance', 'LLMs'],
    isLookingForMembers: true,
    submissionId: 'sub-3',
    createdAt: '2026-08-13T18:00:00Z'
  }
];

export const INITIAL_SUBMISSIONS: Submission[] = [
  {
    id: 'sub-1',
    hackathonId: 'hack-agentic-ai-2026',
    teamId: 'team-agentflow',
    teamName: 'AgentFlow Core',
    title: 'Sentinels: Autonomous Codebase Security & Bug-Fixing Swarm',
    tagline: 'An ensemble of specialized AI agents that continuously monitors GitHub repositories, identifies zero-day vulnerabilities, and automatically produces verified patch PRs.',
    description: `### Inspiration
Modern development teams waste hundreds of hours every quarter triaging CVE alerts and fixing repetitive dependency rot. We wanted to build an autonomous swarm that doesn't just notify you about vulnerabilities, but actually clones the code in a sandbox, replicates the bug with a synthesized unit test, fixes the vulnerability, and verifies the test turns green before submitting a ready-to-merge PR.

### What it does
- **Continuous Static & Dynamic Analysis**: Ingests repository AST and dependency trees.
- **Autonomous Vulnerability Verification**: Generates failing test cases (Red phase).
- **Multi-Agent Repair Workflow**: An Architect agent plans the fix, a Coder agent writes the patch, and a Critic agent audits for regressions.
- **Automated PR Dispatch**: Opens a verified GitHub pull request complete with reproduction logs, unit test verification, and threat mitigation documentation.

### How we built it
Built using Next.js 16 App Router on the frontend with Tailwind CSS, interacting with a Python FastAPI swarm powered by Claude 3.5 Sonnet and OpenAI GPT-4o via LangGraph. Vector storage is managed via Pinecone for codebase embeddings and AST chunk similarity search.`,
    inspiration: 'Developers spend too much time debugging and fixing security alerts manually.',
    whatItDoes: 'Autonomous security triage, synthetic test generation, and verified patch PR creation.',
    howWeBuiltIt: 'Next.js 16, TypeScript, LangGraph, Claude 3.5 Sonnet, Pinecone, FastAPI, Docker sandboxes.',
    challenges: 'Preventing LLM hallucinated fixes and ensuring sandboxed execution safety without runaway loops.',
    accomplishments: 'Achieved 89% zero-regression pass rate across 50 benchmark open-source vulnerability test suites.',
    whatWeLearned: 'Agent consensus mechanisms drastically reduce hallucination compared to single-agent prompting.',
    whatsNext: 'Self-improving memory modules that learn team coding conventions and style guides.',
    techStack: ['Next.js 16', 'TypeScript', 'TailwindCSS', 'Python', 'LangGraph', 'Pinecone', 'Docker', 'FastAPI'],
    trackId: 'track-ai-devtools',
    trackName: 'Agentic Developer Tools',
    optedInPrizes: ['prize-grand', 'prize-devtools', 'prize-sponsor-groq'],
    logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1000&auto=format&fit=crop&q=80',
    demoUrl: 'https://sentinels-agent.vercel.app',
    githubUrl: 'https://github.com/alexchen/sentinels-autonomous-security',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    screenshots: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&auto=format&fit=crop&q=80'
    ],
    upvotes: 142,
    hasUpvoted: false,
    submittedAt: '2026-08-14T16:45:00Z',
    status: 'under_review',
    judgeScores: [
      {
        judgeId: 'user-3',
        judgeName: 'Dr. Marcus Vance',
        criteriaScores: [
          { criteriaId: 'rubric-innovation', score: 9 },
          { criteriaId: 'rubric-execution', score: 10 },
          { criteriaId: 'rubric-impact', score: 9.5 },
          { criteriaId: 'rubric-ux', score: 9 },
          { criteriaId: 'rubric-presentation', score: 9.5 }
        ],
        comments: 'Outstanding architecture! The test-driven verification sandbox sets a new standard for autonomous code agents.',
        submittedAt: '2026-08-15T08:30:00Z'
      }
    ],
    calculatedScore: 9.4,
    rank: 1
  },
  {
    id: 'sub-2',
    hackathonId: 'hack-agentic-ai-2026',
    teamId: 'team-mediscan',
    teamName: 'MediScan Swarm',
    title: 'TrialMatch AI: Autonomous Clinical Trial Synthesis & Cohort Discovery',
    tagline: 'Multi-agent system parsing 400,000+ medical journals and ClinicalTrials.gov to match eligible oncology patients with life-saving experimental therapies.',
    description: `### Inspiration
Over 80% of clinical trials fail to meet enrollment targets on time, delaying life-saving cures. Patients and oncologists struggle to parse thousands of pages of unstructured inclusion and exclusion criteria.

### What it does
TrialMatch deploys specialized medical ontology agents that extract structured biomarker requirements from clinical trial protocols and compares them against anonymized patient EHR records in real-time.`,
    inspiration: 'Bridging the gap between groundbreaking clinical trials and cancer patients in desperate need.',
    whatItDoes: 'Automated trial protocol parsing and instant biomarker eligibility scoring.',
    howWeBuiltIt: 'PyTorch, BioBERT, Llama-3-70b-Instruct on Groq, Next.js frontend, FHIR API connectors.',
    challenges: 'Handling complex negative medical assertions and complex genetic biomarker synonyms.',
    accomplishments: 'Reduced trial eligibility assessment time from 4.5 hours to 18 seconds.',
    whatWeLearned: 'Domain-specific medical prompt grounding is essential for patient safety.',
    whatsNext: 'Integration with major hospital EHR networks via Epic FHIR APIs.',
    techStack: ['Python', 'BioBERT', 'Groq', 'FastAPI', 'Next.js', 'PostgreSQL', 'TailwindCSS'],
    trackId: 'track-ai-healthcare',
    trackName: 'Healthcare & Science Intelligence',
    optedInPrizes: ['prize-grand', 'prize-healthcare'],
    coverImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1000&auto=format&fit=crop&q=80',
    demoUrl: 'https://trialmatch-ai.vercel.app',
    githubUrl: 'https://github.com/elenarostova/trialmatch-agent',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    screenshots: [
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&auto=format&fit=crop&q=80'
    ],
    upvotes: 98,
    hasUpvoted: false,
    submittedAt: '2026-08-14T20:10:00Z',
    status: 'under_review',
    judgeScores: [],
    calculatedScore: 9.1,
    rank: 2
  },
  {
    id: 'sub-3',
    hackathonId: 'hack-agentic-ai-2026',
    teamId: 'team-finpilot',
    teamName: 'FinPilot AI',
    title: 'AlphaPulse: Autonomous Financial 10-K & Real-time Earnings Call Agent',
    tagline: 'Autonomous analyst that listens to quarterly earnings calls, dissects balance sheets, and detects subtle sentiment discrepancies in real-time.',
    description: `### Inspiration
Financial disclosures contain thousands of pages of fine-print footnotes where crucial risk factors are hidden. AlphaPulse performs deep cross-quarter diffing and financial forensic auditing.`,
    techStack: ['Next.js', 'TypeScript', 'Python', 'Whisper API', 'OpenAI', 'DuckDB'],
    trackId: 'track-ai-finance',
    trackName: 'Autonomous Finance & Market Analysis',
    optedInPrizes: ['prize-grand', 'prize-sponsor-groq'],
    coverImage: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1000&auto=format&fit=crop&q=80',
    demoUrl: 'https://alphapulse-finance.vercel.app',
    githubUrl: 'https://github.com/davidkim/alphapulse-agent',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    screenshots: [],
    upvotes: 76,
    hasUpvoted: false,
    submittedAt: '2026-08-15T02:30:00Z',
    status: 'under_review',
    judgeScores: [],
    calculatedScore: 8.8,
    rank: 3
  }
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    hackathonId: 'hack-agentic-ai-2026',
    title: 'Midway Mentorship AMA: Live Q&A with Senior AI Researchers Today at 4 PM UTC',
    content: 'Join us on the official YouTube and Discord stage for live 1-on-1 architecture feedback, agent prompt debugging, and advice on crafting winning submissions!',
    publishedAt: '2026-08-15T09:00:00Z',
    authorName: 'Sarah Jenkins (DevsHub Lead)',
    authorAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    isPinned: true,
    category: 'workshop'
  },
  {
    id: 'ann-2',
    hackathonId: 'hack-agentic-ai-2026',
    title: 'Submission Deadline Reminder & Best Practices Guide',
    content: 'Submissions will strictly close on Aug 23 at 11:59 PM UTC. Ensure your GitHub repo is public and test your demo URL in incognito mode before submitting.',
    publishedAt: '2026-08-14T11:20:00Z',
    authorName: 'Sarah Jenkins (DevsHub Lead)',
    authorAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    isPinned: false,
    category: 'deadline'
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'New Team Member Request',
    message: 'Elena Rostova requested to join your team "AgentFlow Core" as a Smart Contract Engineer.',
    timestamp: '15 mins ago',
    read: false,
    type: 'team'
  },
  {
    id: 'notif-2',
    title: 'Score Submitted by Judge',
    message: 'Dr. Marcus Vance submitted an evaluation score for your project "Sentinels".',
    timestamp: '2 hours ago',
    read: false,
    type: 'judging'
  },
  {
    id: 'notif-3',
    title: 'Hackathon Workshop Live',
    message: 'Midway Architecture Mentorship AMA is starting in 30 minutes!',
    timestamp: '4 hours ago',
    read: true,
    type: 'announcement'
  }
];
