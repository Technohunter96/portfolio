export const navItems = [
  { name: 'About', link: '#about' },
  { name: 'Projects', link: '#projects' },
  { name: 'Experience', link: '#experience' },
  { name: 'Contact', link: '#contact' },
];

export const gridItems = [
  {
    id: 1,
    title: 'I prioritize client collaboration, fostering open communication ',
    description: '',
    className: 'lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]',
    imgClassName: 'w-full h-full',
    titleClassName: 'justify-end',
    img: '/b1.svg',
    spareImg: '',
  },
  {
    id: 2,
    title: "I'm very flexible with time zone communications",
    description: '',
    className: 'lg:col-span-2 md:col-span-3 md:row-span-2',
    imgClassName: '',
    titleClassName: 'justify-start',
    img: '',
    spareImg: '',
  },
  {
    id: 3,
    title: 'My tech stack',
    description: 'I constantly try to improve',
    className: 'lg:col-span-2 md:col-span-3 md:row-span-2',
    imgClassName: '',
    titleClassName: 'justify-center',
    img: '',
    spareImg: '',
  },
  {
    id: 4,
    title: 'Tech enthusiast with a passion for development.',
    description: '',
    className: 'lg:col-span-2 md:col-span-3 md:row-span-1',
    imgClassName: '',
    titleClassName: 'justify-start',
    img: '/grid.svg',
    spareImg: '/b4.svg',
  },
  {
    id: 5,
    title: 'Rewriting a Streamlit data app from Keboola into a React + Kotlin (Spring) stack with PostgreSQL',
    description: 'The Inside Scoop',
    className: 'md:col-span-3 md:row-span-2',
    imgClassName: 'absolute right-0 bottom-0 md:w-96 w-60',
    titleClassName: 'justify-center md:justify-start lg:justify-center',
    img: '/b5.svg',
    spareImg: '/grid.svg',
  },
  {
    id: 6,
    title: 'Do you want to start a project together?',
    description: '',
    className: 'lg:col-span-2 md:col-span-3 md:row-span-1',
    imgClassName: '',
    titleClassName: 'justify-center md:max-w-full max-w-60 text-center',
    img: '',
    spareImg: '',
  },
];

export const projects = [
  {
    id: 0,
    title: 'DevStash',
    des: 'Live SaaS (devstash.eu): AI-enhanced hub for snippets, prompts, commands, notes and files. Auth, Stripe billing, R2 file storage, OpenAI features.',
    img: '/devstash.png',
    iconLists: [
      '/re.svg',
      '/typescript.svg',
      '/next.svg',
      '/tail.svg',
      '/postgresql.svg',
      '/prisma.svg',
    ],
    link: 'https://github.com/Technohunter96/devstash',
    branch: 'master', // default branch, used for the CI status badge
    url: 'https://devstash.eu',
  },
  {
    id: 1,
    title: 'ProStore',
    des: 'A full featured Ecommerce website built with Next.js, TypeScript, PostgreSQL and Prisma.',
    img: '/prostore.svg',
    iconLists: [
      '/re.svg',
      'typescript.svg',
      '/next.svg',
      '/tail.svg',
      'postgresql.svg',
      '/prisma.svg',
    ],
    link: 'https://github.com/Technohunter96/ProStore',
    branch: 'main', // default branch, used for the CI status badge
    url: 'https://pro-store-eight.vercel.app/',
  },
  {
    id: 2,
    title: 'Property Pulse',
    des: 'Next.js app for listing and searching rental properties. Images are stored in Cloudflare R2.',
    img: '/propertyPulse.svg',
    iconLists: ['/re.svg', '/cloudflare.svg', '/next.svg', '/tail.svg', '/mongo.svg', '/mapbox.svg'],
    link: 'https://github.com/Technohunter96/property-pulse',
    branch: 'master', // default branch, used for the CI status badge
    url: 'https://property-pulse-teal.vercel.app/',
  },
  {
    id: 3,
    title: 'BookStore',
    des: 'Book database platform built with the MERN stack & Redux. Cover uploads are stored in Cloudflare R2.',
    img: '/book.svg',
    iconLists: ['/re.svg', '/bs.svg', '/mongo.svg', '/redux.svg', '/node-js.svg', '/cloudflare.svg'],
    link: 'https://github.com/Technohunter96/BookStore',
    branch: 'master', // default branch, used for the CI status badge
    url: 'https://bookstore-ls6g.onrender.com/',
  },
  {
    id: 4,
    title: 'House Marketplace',
    des: 'Marketplace for houses: React frontend, serverless API on Vercel, MongoDB, Cloudflare R2 image storage and Firebase Auth.',
    img: '/house.svg',
    iconLists: ['/re.svg', '/mongo.svg', '/cloudflare.svg', '/firebase.svg', '/leaflet.svg'],
    link: 'https://github.com/Technohunter96/house-marketplace',
    branch: 'main', // default branch, used for the CI status badge
    url: 'https://house-marketplace-lemon-two.vercel.app/',
  },
  {
    id: 5,
    title: 'Animated Apple Iphone 3D Website',
    des: 'Recreated the Apple iPhone 15 Pro website, combining GSAP animations and Three.js 3D effects..',
    img: '/p4.svg',
    iconLists: ['/next.svg', '/tail.svg', '/ts.svg', '/three.svg', '/gsap.svg'],
    link: 'https://github.com/Technohunter96/apple_website',
    branch: 'main', // default branch, used for the CI status badge
    url: 'https://apple-website-lilac-two.vercel.app/',
  },
  {
    id: 6,
    title: 'Support Desk App',
    des: 'Support ticket app built with the MERN stack',
    img: '/support.svg',
    iconLists: ['/re.svg', '/bs.svg', '/mongo.svg', '/redux.svg', '/node-js.svg'],
    link: 'https://github.com/Technohunter96/support-desk-app',
    branch: 'master', // default branch, used for the CI status badge
    url: 'https://support-desk-multihunter.onrender.com/',
  },
  {
    id: 7,
    title: 'Developer portfolio',
    des: 'Minimalist Dev Portfolio with 3D elements & beautiful animations ',
    img: '/portfolio.svg',
    iconLists: ['/re.svg', '/next.svg', '/tail.svg', '/three.svg', '/framer.svg', 'sentry.svg'],
    link: 'https://github.com/Technohunter96/portfolio',
    branch: 'main', // default branch, used for the CI status badge
    url: '/',
  },
];

export const companies = [
  {
    id: 1,
    name: 'JavaScript',
    img: '/js.svg',
    nameImg: '/cloudName.svg',
  },
  {
    id: 2,
    name: 'React',
    img: '/re.svg',
    nameImg: '/appName.svg',
  },
  {
    id: 3,
    name: 'Redux',
    img: '/redux.svg',
    nameImg: '/dockerName.svg',
  },
  {
    id: 4,
    name: 'Next.js',
    img: '/nextjs.svg',
    nameImg: '/dockerName.svg',
  },
  {
    id: 5,
    name: 'Microsoft',
    img: '/ms.svg',
    nameImg: '/streamName.svg',
  },
  {
    id: 6,
    name: 'Sharepoint',
    img: '/sharepoint.svg',
    nameImg: '/hostName.svg',
  },
  {
    id: 7,
    name: 'Power Automate',
    img: '/pa.svg',
    nameImg: '/streamName.svg',
  },
  {
    id: 8,
    name: 'Python',
    img: '/python.svg',
    nameImg: '/streamName.svg',
  },
  {
    id: 9,
    name: 'Streamlit',
    img: '/streamlit.svg',
    nameImg: '/streamName.svg',
  },
  {
    id: 10,
    name: 'Keboola',
    img: '/keboola.svg',
    nameImg: '/streamName.svg',
  },
  {
    id: 11,
    name: 'Snowflake',
    img: '/snowflake.svg',
    nameImg: '/streamName.svg',
  },
  {
    id: 12,
    name: 'PostgreSQL',
    img: '/postgresql.svg',
    nameImg: '/streamName.svg',
  },
  {
    id: 13,
    name: 'Kotlin',
    img: '/kotlin.svg',
    nameImg: '/streamName.svg',
  },
  {
    id: 14,
    name: 'Spring Boot',
    img: '/springboot.svg',
    nameImg: '/streamName.svg',
  },
  {
    id: 15,
    name: 'GitHub Actions',
    img: '/githubactions.svg',
    nameImg: '/streamName.svg',
  },
  {
    id: 16,
    name: 'CI/CD',
    img: '/git.svg',
    nameImg: '/streamName.svg',
  },
  {
    id: 17,
    name: 'Linux',
    img: '/linux.svg',
    nameImg: '/streamName.svg',
  },
];

export const workExperience = [
  {
    id: 4,
    title: 'Software & Data Engineer',
    period: '2025 – Present',
    desc: 'Building full-stack, AI-enabled applications and data pipelines: Streamlit apps in Keboola on Snowflake, now rewritten into React + Kotlin (Spring) with PostgreSQL. Automating builds, tests and deployments with GitHub Actions CI/CD.',
    className: 'md:col-span-1 lg:col-span-2',
    thumbnail: '/exp3.svg',
  },
  {
    id: 2,
    title: 'SharePoint Developer',
    period: '2024 – 2025',
    desc: 'Designed and implemented intranet applications using Nintex Forms & Flows, Plumsail Forms, and Power Automate. Managed data integrations with SQL and PowerShell for seamless workflows.',
    className: 'md:col-span-1',
    thumbnail: '/exp2.svg',
  },
  {
    id: 1,
    title: 'Junior Front-end Developer',
    period: '2023 – 2024',
    desc: 'Developed dynamic UI components using React and Tailwind CSS. Focused on responsive design, user experience, and performance optimization.',
    className: 'md:col-span-1',
    thumbnail: '/exp4.svg',
  },
];

export const socialMedia = [
  {
    id: 1,
    img: '/git.svg',
    url: 'https://github.com/Technohunter96',
  },
  {
    id: 3,
    img: '/link.svg',
    url: 'https://www.linkedin.com/in/michal-havl%C3%ADk-35068a290/',
  },
];
