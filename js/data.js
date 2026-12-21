// Add projects below. Categories become domain filters and tags become skill filters.
window.SITE_DATA = {
  name: "Melody Bai",
  tagline: "CS @ UMich • Accessibility • Software Testing",
  about: "I build accessible software and test how it behaves. My projects range from a reading guide for Chrome to a tool that detects hidden text in PDFs.",
  links: [
    {
      label: "GitHub Profile",
      url: "https://github.com/catchafallingstar",
      icon: "fab fa-github"
    },
    {
      label: "LinkedIn",
      url: "https://linkedin.com/in/melody-bai-1101051212121212121212",
      icon: "fab fa-linkedin"
    },
    {
      label: "Email",
      url: "mailto:bxybai@umich.edu",
      icon: "fas fa-envelope"
    },
    {
      label: "Resume",
      url: "resume.html",
      icon: "fas fa-file-alt"
    }
  ],
  contact: [
    {
      label: "Email",
      value: "bxybai@umich.edu",
      url: "mailto:bxybai@umich.edu"
    },
    {
      label: "LinkedIn",
      value: "Melody Bai",
      url: "https://www.linkedin.com/in/melody-bai-1101051212121212121212"
    },
    {
      label: "Location",
      value: "Ann Arbor, MI"
    },
    {
      label: "GitHub profile",
      value: "catchafallingstar",
      url: "https://github.com/catchafallingstar"
    }
  ],
  skills: ["Python", "C++", "Java", "JavaScript", "SQL", "HTML/CSS", "React", "Vite", "Django", "PostgreSQL", "PyMuPDF", "Ollama", "Git", "Linux", "AWS", "NVDA", "ZoomText", "Read&Write", "Adobe Acrobat", "PDF remediation", "usability testing", "automated testing"],
  education: [
    {
      school: "University of Michigan - Ann Arbor",
      degree: "B.S.E. in Computer Science",
      years: "Aug 2023 – May 2027",
      award: "Local Impact – Community Favorite, JacHacks a2Tech Hackathon (2026)"
    }
  ],
  experience: [
    {
      role: "Accessibility Ambassador / Accessible Gaming Project Lead",
      org: "Shapiro Undergraduate Library",
      years: "Jan 2025 – Present",
      bullets: ["Led a project with the Computer and Video Game Archive to produce 10 adaptive gaming guides and a quick-start guide.", "Wrote 10+ tutorials on NVDA, ZoomText, Read&Write, and Adobe Acrobat. Interviewed students and staff about accessibility barriers.", "Corrected PDF tags, document structure, and reading order for screen readers."]
    },
    {
      role: "Software Engineering Course Grader (EECS 481)",
      org: "University of Michigan",
      years: "Aug 2026 – Present",
      bullets: ["Grade assignments on automated testing, mutation testing, code coverage, and defect detection.", "Review code and resolve regrade requests by explaining test logic and software behavior."]
    },
    {
      role: "Web Developer",
      org: "Dr. Maldonado’s Research Group",
      years: "Sep 2024 – May 2025",
      bullets: ["Automated the migration of 1,000+ research pages with Python.", "Redesigned an electrochemistry website with HTML, CSS, and JavaScript to improve navigation and accessibility."]
    },
    {
      role: "Research Assistant",
      org: "Dr. Tang's Research Group",
      years: "Jan 2024 - Aug 2024",
      bullets: ["Created 8 scientific illustrations of skin layers and self-healing mechanisms using Adobe Illustrator.", "Aided graduate students to design scientific graphs that documented findings for the lab."]
    }
  ],
  projects: [
    {
      image: "",
      name: "SourceTrust",
      date: "Oct 2026 – Present",
      startDate: "2026-10-01",
      categories: ["AI Security", "PDF Analysis"],
      tags: ["Python", "PyMuPDF", "Ollama", "LLMs"],
      links: [
        {
          label: "GitHub",
          url: "https://github.com/catchafallingstar/SourceTrustHiddenContentChecker"
        }
      ],
      description: "Built a command-line tool that flags hidden PDF text using font size, opacity, and rendering properties. It exports an audit report and filtered text. Tested how hidden instructions in a research PDF affected local language models by comparing responses before and after filtering."
    },
    {
      image: "",
      name: "Web Accessibility Chrome Extension",
      date: "Sep – Dec 2026",
      startDate: "2026-09-01",
      categories: ["Accessibility", "Web Development"],
      tags: ["JavaScript", "HTML", "CSS", "Usability Testing"],
      links: [
        {
          label: "GitHub",
          url: "https://github.com/jackc4444/accessibility_extension"
        }
      ],
      description: "Co-developed a Chrome extension that lets readers with low vision adjust text size, spacing, contrast, link highlighting, and reading guides. Ran think-aloud usability tests that revealed overlapping elements and contrast issues."
    },
    {
      image: "",
      name: "Road to Research",
      date: "Jul 2026 – Present",
      startDate: "2026-07-01",
      categories: ["Research Discovery", "AI", "Full Stack", "Web Scraping"],
      tags: ["Python", "Jac", "LLMs", "React", "CSS", "Streamlit", "PostgreSQL"],
      links: [
        {
          label: "GitHub",
          url: "https://github.com/catchafallingstar/professor-search-platform"
        }
      ],
      description: "Road to Research helps students find professors in their field, explore recent papers and grants, and see which labs are recruiting. I built the matching workflow that uses university affiliations and known papers to distinguish authors with the same name in OpenAlex. We used language models to find public recruiting statements. Our Jac prototype won Local Impact – Community Favorite at JacHacks a2Tech. I’m now porting it back to Python, building on my original Streamlit and PostgreSQL prototype."
    },
    {
      image: "assets/Accessible-infographic-converter.png",
      name: "Accessible Infographic Converter",
      date: "May – Jun 2026",
      startDate: "2026-05-01",
      categories: ["Accessibility", "Full Stack"],
      tags: ["React", "Vite", "Django", "Python"],
      links: [
        {
          label: "Website",
          url: "https://acc-info-convert-frontend.vercel.app/"
        },
        {
          label: "GitHub code source",
          url: "https://github.com/catchafallingstar/acc_info_convert_frontend"
        }
      ],
      description: "Built and deployed a web app that converts flowcharts and timelines into structured PDFs for screen readers. Designed the upload form with semantic HTML, keyboard navigation, visible focus indicators, and accessible labels."
    },
    {
      image: "assets/market.png",
      name: "Full-Stack Django Marketplace",
      date: "March 2026 – April 2026",
      startDate: "2026-03-21",
      categories: ["Full Stack", "Database"],
      tags: ["Python", "Django", "Web Development"],
      links: [
        {
          label: "Website",
          url: "https://catchafallingstar.pythonanywhere.com/"
        }
      ],
      description: "Built a dynamic marketplace application using Django 5.2 and PythonAnywhere. Architected custom Django Models, Views, and Forms to manage dynamic content and batch data loading. Implemented full CRUD functionality with user authentication, allowing users to manage owned rows, upload pictures, post comments, and utilize marketplace search and favorite features."
    },
    {
      image: "assets/ESTIR.png",
      name: "ECS Electrochemistry Knowledge Base Web Redesign & Migration",
      date: "Sept 2024 – May 2025",
      startDate: "2024-09-01",
      categories: ["Web Development", "Accessibility"],
      tags: ["Python", "HTML/CSS/JS"],
      links: [
        {
          label: "Website (on GitHub)",
          url: "https://patrickyang23.github.io/ESTIR-Web-Design/"
        }
      ],
      description: "Redesigned an electrochemistry research website using HTML/CSS/JS for improved accessibility, and automated the migration of 1,000+ legacy pages using Python."
    },
    {
      image: "assets/db.png",
      name: "Social Media Database System",
      date: "March 2026 – April 2026",
      startDate: "2026-03-01",
      categories: ["Database", "Systems & Backend"],
      tags: ["Java", "SQL"],
      links: [],
      description: "Architected a relational database and engineered a Java/JDBC backend application. Executed data ingestion via complex SQL scripts to ensure data integrity during legacy migrations using DDL constraints, and optimized queries for efficient large-scale data retrieval."
    },
    {
      image: "assets/lolda.png",
      name: "League of Legends Data Analysis",
      categories: ["Data Analysis"],
      tags: ["Python"],
      links: [],
      description: "Analyzed over 10,000 professional match datasets using Python and Pandas to identify gameplay meta trends and team composition correlations."
    },
    {
      image: "assets/eecs281p3.png",
      name: "Relational Database Engine",
      categories: ["Database", "Systems & Backend"],
      tags: ["Linux", "C++"],
      links: [],
      description: "Engineered a C++ in-memory database to parse and execute custom SQL queries. Reduced data retrieval time complexity using dynamic Hash and BST indexing, and developed comprehensive edge-case test suites to validate performance and ensure zero memory leaks."
    },
    {
      image: "assets/eec280Euchure.png",
      name: "Euchre Game Simulation",
      categories: ["Systems & Backend"],
      tags: ["C++", "Linux"],
      links: [],
      description: "Developed a card game simulation utilizing Abstract Data Types (ADTs) and overloaded operators to evaluate complex, context-dependent card hierarchies. Validated core game state logic via targeted unit tests using a custom C++ testing framework."
    },
    {
      image: "assets/img_classification.png",
      name: "CIFAR-10 Image Classification Models",
      categories: ["Machine Learning"],
      tags: ["Python"],
      links: [],
      description: "Designed and trained Convolutional Neural Networks (CNN) and Fully Connected Networks in Python to classify CIFAR-10 images. Conducted hyperparameter tuning on learning rates and activation functions (ReLU/Sigmoid) to optimize test accuracy."
    },
    {
      image: "assets/rein.png",
      name: "Reinforcement Learning Agents",
      categories: ["Machine Learning", "AI"],
      tags: ["Python", "AI & Systems"],
      links: [],
      description: "Developed Reinforcement Learning agents using Q-Learning and Active Adaptive Dynamic Programming (ADP) to navigate and maximize rewards in highly stochastic environments."
    },
    {
      image: "assets/coverage.png",
      name: "Software Coverage Analysis",
      categories: ["Software Testing", "Automated Testing"],
      tags: ["Python", "C++", "Java", "AWS"],
      links: [],
      description: "Designed high-coverage test suites for massive legacy codebases (385,000+ lines of code) including libpng and JFreeChart. Utilized white-box and black-box methodologies, and tools like gcov and cobertura, to maximize statement and branch coverage across C, Java, and Python environments."
    },
    {
      image: "assets/mutation.png",
      name: "Mutation Testing & Automated Fuzzing Suite",
      categories: ["Software Testing", "Automated Testing"],
      tags: ["Python", "C++", "Java", "AWS"],
      links: [],
      description: "Developed a custom Python testing framework utilizing Abstract Syntax Trees (AST) to perform mutation testing and evaluate test suite adequacy. Additionally, orchestrated industry-standard fuzzing tools like American Fuzzy Lop (AFL) and Randoop to automatically discover edge-case vulnerabilities in C++ and Java codebases."
    },
    {
      image: "assets/fa.png",
      name: "Algorithmic Debugging & Fault Localization",
      categories: ["Software Testing", "Automated Testing"],
      tags: ["Python", "AI & Systems", "AWS"],
      links: [],
      description: "Engineered automated debugging algorithms in Python to accelerate software maintenance. Implemented Delta Debugging to programmatically minimize complex failing inputs, and built a Coverage-Based Fault Localization tool to mathematically isolate defective code lines using test execution traces."
    }
  ],
  publications: []
};
