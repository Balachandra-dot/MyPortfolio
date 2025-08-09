// Portfolio Configuration File
// Edit this file to customize your portfolio content

const PORTFOLIO_CONFIG = {
    // Personal Information
    personal: {
        name: "Your Name",
        title: "Full Stack Developer",
        description: "Creating innovative digital solutions with passion and precision",
        email: "your.email@example.com",
        location: "City, Country"
    },

    // About Section
    about: {
        title: "About Me",
        content: [
            "I am a Full Stack Developer with a passion for creating scalable and efficient digital solutions. I specialize in building modern web applications that deliver exceptional user experiences.",
            "With over 3 years of experience, I've worked with startups and established companies to deliver high-quality products that solve real-world problems."
        ],
        skills: [
            "JavaScript", "React", "Python", "Node.js", "SQL", "Git",
            "TypeScript", "Next.js", "MongoDB", "AWS", "Docker", "Figma"
        ]
    },

    // Portfolio Projects
    portfolio: {
        title: "My Work",
        projects: [
            {
                name: "Task Management App",
                description: "Web app for managing tasks, built with React and Firebase. Features real-time updates, user authentication, and responsive design.",
                technologies: ["React", "Firebase", "CSS3"],
                image: "task-app.jpg",
                liveLink: "https://yourprojectlink.com",
                sourceLink: "https://github.com/yourusername/task-app"
            },
            {
                name: "Data Dashboard",
                description: "Data visualization dashboard using Python and Plotly. Interactive charts and real-time data updates for business analytics.",
                technologies: ["Python", "Plotly", "Pandas"],
                image: "dashboard.jpg",
                liveLink: "https://yourprojectlink.com",
                sourceLink: "https://github.com/yourusername/dashboard"
            },
            {
                name: "E-commerce Platform",
                description: "Full-stack e-commerce solution with React frontend, Node.js backend, and MongoDB database. Payment integration and admin panel.",
                technologies: ["React", "Node.js", "MongoDB"],
                image: "ecommerce.jpg",
                liveLink: "https://yourprojectlink.com",
                sourceLink: "https://github.com/yourusername/ecommerce"
            }
        ]
    },

    // Experience Timeline
    experience: {
        title: "Experience",
        jobs: [
            {
                role: "Frontend Developer",
                company: "TechCorp Inc.",
                duration: "2021 - Present",
                description: "Built scalable UI components and improved website performance by 30%. Collaborated with design and backend teams to deliver high-quality user experiences.",
                achievements: ["Improved website performance by 30%", "Built reusable component library", "Led frontend architecture decisions"]
            },
            {
                role: "UX Designer",
                company: "DesignHub",
                duration: "2019 - 2021",
                description: "Designed mobile-first interfaces for SaaS products. Conducted user research and usability testing to improve product design.",
                achievements: ["Designed 5+ SaaS interfaces", "Conducted 20+ user interviews", "Improved conversion rates by 25%"]
            },
            {
                role: "Junior Developer",
                company: "StartupXYZ",
                duration: "2018 - 2019",
                description: "Developed responsive websites and web applications. Learned modern development practices and frameworks.",
                achievements: ["Built 3 client websites", "Learned React and Node.js", "Contributed to open source projects"]
            }
        ]
    },

    // Contact Section
    contact: {
        title: "Get In Touch",
        description: "Whether you have a question or just want to connect, feel free to drop a message!",
        buttonText: "Send Message"
    },

    // Social Links
    social: {
        linkedin: "https://linkedin.com/in/yourname",
        github: "https://github.com/yourusername",
        twitter: "https://twitter.com/yourhandle",
        email: "mailto:your.email@example.com"
    },

    // Footer
    footer: {
        text: "© Your Name 2024 | Built with passion",
        additionalLinks: [
            { text: "Privacy Policy", url: "/privacy" },
            { text: "Terms of Service", url: "/terms" }
        ]
    },

    // Theme Colors (optional - override default CSS)
    theme: {
        primary: "#0A0A0A",
        secondary: "#FFFFFF", 
        accent: "#007BFF",
        background: "#F4F4F4",
        text: "#0A0A0A"
    },

    // Meta Information for SEO
    meta: {
        title: "Your Name - Full Stack Developer Portfolio",
        description: "Professional portfolio showcasing web development projects, skills, and experience. Specializing in React, Node.js, and modern web technologies.",
        keywords: "web developer, full stack developer, React developer, portfolio, JavaScript, Node.js",
        author: "Your Name",
        ogImage: "https://yoursite.com/og-image.jpg"
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PORTFOLIO_CONFIG;
}
