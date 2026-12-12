/**
 * Centralized project data for the portfolio site
 * All project information is stored here for easier maintenance and updates
 */

export const softwareEngineeringProjects = {
  professional: [
    {
      imageSrc: '/dopolitics.png',
      imageAlt: 'DoPolitics showing the officials for the Illinois State Capitol and Senator Tammy Duckworth\'s attendance, pay and votes',
      title: 'DoPolitics',
      linkUrl: 'https://dopolitics.org',
      linkText: 'Visit Live Site',
      description: 'Enter a street address and see everyone elected to hold power over it: your members of Congress, with their attendance, pay and the bill behind every vote, and your state officials in all 50 states, from legislators to courts, utility commissions and elected boards, with what each office does and when you get a say. Built backend-first in Python with FastAPI and PostgreSQL/PostGIS: the address is geocoded with the Census and matched to its districts with point-in-polygon queries, then discarded, never stored or logged. Seven Render cron jobs load votes, bills and state offices, including from State Officeholders, a public-domain dataset I built and validate in CI. Claude drafts plain-language summaries and office descriptions only from official sources, and I reviewed all 1,100+ by hand before launch.'
    },
    {
      imageSrc: '/state-officeholders.png',
      imageAlt: 'The State Officeholders README on GitHub, with its passing CI badge and what the dataset covers',
      title: 'State Officeholders',
      linkUrl: 'https://github.com/jrwiegsDev/state-officeholders',
      linkText: 'View on GitHub',
      description: 'A public-domain dataset of every elected state office in the US, 439 offices across all 50 states: how each is chosen, who holds it, and a quoted official source for every fact. Each state is a YAML file checked against strict Pydantic models and a generated JSON Schema, with 205 tests, lint and type checks in GitHub Actions CI, plus a manually run source-check workflow that opens an issue when a curated seat is about to go empty. DoPolitics loads its newest data into PostgreSQL every night, checked against a pinned version of its models, to show state officials by street address.'
    },
    {
      imageSrc: '/asteroids.png',
      imageAlt: 'Asteroids game running in the browser',
      title: 'Asteroids',
      linkUrl: 'https://asteroids-1nst.onrender.com/',
      linkText: 'Click to Play!',
      description: 'Bring the classic arcade game to the browser with nothing to install: written in Python with pygame and compiled to WebAssembly with pygbag. Started as a Boot.dev guided project; I extended it with scoring, lives, respawn invulnerability, and restart, then added a GitHub Actions CI build check and automatic deploys to a Render static site. Keyboard controls for now, with mobile touch controls coming next.'
    }
  ],
  skills: [
    {
      imageSrc: '/markdown-previewer.png',
      imageAlt: 'Markdown Previewer Project',
      title: 'React Markdown Previewer',
      linkUrl: 'https://markdown-previewer-x5q6.onrender.com',
      linkText: 'View Live Project',
      description: 'A real-time Markdown editor built with React. Users can type Markdown in a text area and see the formatted HTML output rendered instantly on the page.'
    },
    {
      imageSrc: '/hp-api-app.png',
      imageAlt: 'Harry Potter API App Project',
      title: 'Harry Potter Character & Spell Finder',
      linkUrl: 'https://hp-api-app.onrender.com',
      linkText: 'View Live Project',
      description: 'A dynamic single-page application that fetches and displays data from the Harry Potter API, featuring real-time search, filtering, and a custom magic wand cursor effect.'
    },
    {
      imageSrc: '/naruto-api-app.png',
      imageAlt: 'Naruto API App Project',
      title: 'Naruto Character API App',
      linkUrl: 'https://naruto-api-app.onrender.com',
      linkText: 'View Live Project',
      description: 'A responsive web application that fetches and displays character data from a public Naruto API, built using React and Node.js.'
    },
    {
      imageSrc: '/digitalBusinessCard.png',
      imageAlt: 'Digital Business Card Project',
      title: 'Digital Business Card',
      linkUrl: '/projects/digital-business-card',
      linkText: 'View This Project\'s Page',
      description: 'A responsive digital business card featuring a functional back-end contact form built with Node.js and Express.'
    }
  ],
  // Personal and organization projects that have since been handed off or shut down; no longer maintained by me.
  // Optional `status` shows a short line on the card (e.g. when a project was shut down).
  archived: [
    {
      imageSrc: '/Pledge-to-Vote-2026.png',
      imageAlt: 'Pledge to Vote 2026 Project',
      title: 'Pledge to Vote 2026',
      linkUrl: 'https://github.com/jrwiegsDev/pledge-to-vote-2026',
      linkText: 'View Source on GitHub',
      description: 'My first full-stack project shipped to a real domain, built early in my self-taught journey with a lot of help from AI. A site where people pledged to vote in the 2026 Midterms, with a React front end, a Node.js/Express and MongoDB API, a live U.S. heatmap, a Socket.io online-user counter, and server-generated share images. Now that my focus is backend engineering, there is a lot I would build differently; the README on GitHub walks through what and why.',
      status: 'Archived September 2026 · no longer online'
    },
    {
      imageSrc: '/survey-app.png',
      imageAlt: 'Survey & Polling App',
      title: 'Survey & Polling App',
      linkUrl: 'https://github.com/jrwiegsDev/survey-app',
      linkText: 'View Source on GitHub',
      description: 'A full-stack polling application where users voted on topics and saw the results update instantly. Built with a React front end, a Node.js/Express API, and a MongoDB database, early in my self-taught journey.',
      status: 'Archived September 2026 · no longer online'
    },
    {
      imageSrc: '/fortier-website.png',
      imageAlt: 'Julie Fortier Campaign Website',
      title: 'Julie Fortier for Congress Campaign Website',
      linkUrl: null,
      linkText: 'Click Photo for Details',
      description: 'The public website for Julie Fortier\'s 2026 Congressional campaign (IL-12): her story, her policy platform, an events calendar, and volunteer signup and contact forms, all served by the backend of the volunteer management system I built alongside it. A responsive, accessible single-page front end built with React, React Router, and Vite.',
      useModal: true,
      status: 'Sunset August 2026 · no longer online'
    },
    {
      imageSrc: '/volunteer-dashboard.png',
      imageAlt: 'Volunteer Management Dashboard',
      title: 'Volunteer Management Dashboard',
      linkUrl: null,
      linkText: 'Click Photo for Details',
      description: 'A volunteer signup site and admin dashboard for the Fortier campaign. Supporters registered for volunteer opportunities, and campaign staff managed volunteers, tracked event requests, coordinated outreach, and analyzed volunteer data. Features secure authentication, role-based access control, data visualization, and export capabilities. Built with React, Node.js, Express, and MongoDB.',
      useModal: true,
      status: 'Sunset August 2026 · no longer online'
    },
    {
      imageSrc: '/OADC.png',
      imageAlt: 'OADC Website Project',
      title: "O'Fallon Area Democratic Club Website",
      linkUrl: null,
      linkText: 'Click Photo for Details',
      description: 'Commissioned to build the entire website for our local Democratic Club after creating their newsletter management system. This full-stack application served as the online hub of information and events, featuring dynamic content management, event calendars, and member resources powered by a custom Node.js/Express backend.',
      useModal: true,
      status: 'Sunset September 2026 · no longer online'
    },
    {
      imageSrc: '/Newsletter-Events_App.png',
      imageAlt: 'Newsletter and Events Management App',
      title: 'Newsletter & Events Management App',
      linkUrl: null,
      linkText: 'Click Photo for Details',
      description: 'After noticing the local Democratic Club was manually sending individual emails from a personal Gmail account, I proactively built a comprehensive solution to streamline their community outreach. This full-stack application managed subscriber lists, automated newsletter distribution, and tracked events. Built with React, Node.js, Express, and MongoDB. Over 12 months in production it grew the mailing list from 118 to 179 subscribers and delivered 3,200+ emails in its final six months alone. The success of this initiative led to being commissioned to build their entire website.',
      useModal: true,
      status: 'Sunset September 2026 · no longer online'
    }
  ]
};

// Notebooks are stored in public/ in this repo; link to GitHub's rendered view of them
const NOTEBOOK_BASE_URL = 'https://github.com/jrwiegsDev/portfolio-site/blob/main/public';

export const pythonProjects = {
  professional: [
    {
      imageSrc: '/python_project_parole_sim.png',
      title: 'Dynamic Parole Recommendation Simulator',
      description: 'Simulate 500 parole cases to analyze how adding dynamic variables changes release recommendations. This project explores responsible data-driven policy modeling using pandas and matplotlib.',
      linkUrl: `${NOTEBOOK_BASE_URL}/Project_Dynamic-Parole-Recommendation-Simulator.ipynb`
    }
  ],
  skills: [
    {
      imageSrc: '/python_project_web_scraper.png',
      title: 'Automated Web Scraper',
      description: 'Extract live cryptocurrency data using requests, BeautifulSoup, and store the results in a structured DataFrame.',
      linkUrl: `${NOTEBOOK_BASE_URL}/Project_Automated_Web_Scraper.ipynb`
    },
    {
      imageSrc: '/python_project_web_scraper_regex_pandas.png',
      title: 'Web Scraping + Regex + Pandas',
      description: 'Scrape sample HTML data, apply regex patterns for cleaning, and analyze results with pandas.',
      linkUrl: `${NOTEBOOK_BASE_URL}/Project_Web_Scraping_Regex_Pandas.ipynb`
    },
    {
      imageSrc: '/python_project_file_sorter.png',
      title: 'Automatic File Sorter',
      description: 'Organize and sort files in a folder based on file type using os, shutil, and Python automation.',
      linkUrl: `${NOTEBOOK_BASE_URL}/Project_Automatic_File_Sorter.ipynb`
    },
    {
      imageSrc: '/python_project_calculator.png',
      title: 'Calculator',
      description: 'A beginner-friendly CLI calculator that handles basic arithmetic operations with input validation.',
      linkUrl: `${NOTEBOOK_BASE_URL}/Project_Calculator.ipynb`
    },
    {
      imageSrc: '/python_project_unit_converter.png',
      title: 'Unit of Measurement Converter',
      description: 'Convert between units like length, weight, and temperature using reusable functions and clean user input.',
      linkUrl: `${NOTEBOOK_BASE_URL}/Project_Unit_of_Measurement_Converter.ipynb`
    }
  ]
};

export const sqlProjects = [
  {
    imageSrc: '/polling_analyst_sql.png',
    imageAlt: 'Polling Analyst SQL',
    title: 'Polling Analyst: AI & Misinformation',
    goal: 'Analyze public sentiment around AI-generated political content, trust, and misinformation by demographic groups using simulated survey data.',
    skills: 'Complex JOINs, aggregations, CASE logic for custom age bucketing, CTEs, subqueries, percentage breakdowns, and View creation for reusable cleaned data.',
    linkUrl: '/Polling_Analyst_SQL.pdf',
    linkText: 'View Full PDF Report',
    skillsLabel: 'SQL Skills'
  },
  {
    imageSrc: '/political_project_sql.png',
    imageAlt: 'Campaign Data Analysis SQL',
    title: 'Campaign Strategy SQL Analysis',
    goal: 'Identify which campaign factors most strongly predict election wins (fundraising, outreach, events, or turnout).',
    skills: 'Joins, CTEs, aggregations, conditional logic, window functions, and data validation across multiple tables.',
    linkUrl: '/Political_Project_SQL.pdf',
    linkText: 'View Full PDF Report',
    skillsLabel: 'SQL Skills'
  }
];

export const excelProjects = [
  {
    imageSrc: '/Excel_Screenshot.png',
    imageAlt: 'Excel Coffee Dashboard',
    title: 'Coffee Orders Dashboard',
    goal: 'Build an interactive Excel dashboard to explore trends in coffee orders and practice turning raw data into something useful and visual.',
    skills: 'Data cleaning, pivot tables, formulas like INDEX-MATCH, and dashboard design to make the insights easy to explore and understand.',
    linkUrl: '/Coffee_Orders_Portfolio.xlsx',
    linkText: 'Download Coffee Orders Dashboard (.xlsx)',
    skillsLabel: 'Excel Skills',
    download: true
  }
];

export const tableauProjects = [
  {
    imageSrc: '/british_airways_reviews.png',
    imageAlt: 'British Airways Tableau Dashboard',
    title: 'British Airways Reviews Dashboard',
    goal: 'Analyze British Airways customer reviews to uncover insights into passenger satisfaction and identify areas for service improvement.',
    skills: 'Tableau, data connection and preparation, calculated fields, heat maps, bar charts, and interactive dashboard design.',
    linkUrl: 'https://public.tableau.com/app/profile/joe.wiegert/viz/British_Airways_Reviews_17433707890850/Dashboard1',
    linkText: 'View Interactive Dashboard on Tableau Public',
    skillsLabel: 'Skills Used'
  }
];
