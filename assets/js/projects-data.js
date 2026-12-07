/**
 * Portfolio projects data.
 * To add another project, add one object to this array and add its images
 * under assets/images/projects/<slug>/.
 */
window.PORTFOLIO_PROJECTS = [
    {
        slug: "stickerbenzi",
        title: "StickerBenzi",
        shortTitle: "StickerBenzi",
        category: "E-commerce",
        eyebrow: "CUSTOM STICKER STORE",
        status: "Live website",
        summary: "A responsive sticker storefront for browsing ready-made collections, discovering custom designs and placing orders through direct messaging.",
        overview: "StickerBenzi is an online sticker store built around product discovery and simple, direct ordering. Visitors can explore sticker collections, browse product cards, review available product information and contact the store to place an order.",
        challenge: "Present a large variety of sticker designs in a clear storefront while keeping the ordering process simple and familiar for customers.",
        solution: "The website brings product discovery, category browsing and direct order channels into one responsive experience. Customers can contact the store through WhatsApp or Bale to coordinate their orders, including custom design requests.",
        contribution: "Website design and frontend implementation, responsive page composition, product presentation and direct-order user flow.",
        features: [
            "Product catalogue with visual product cards",
            "Product search, category browsing and sorting controls",
            "Custom sticker design and order requests",
            "Direct ordering through WhatsApp and Bale",
            "Multiple contact paths for customer communication",
            "Responsive layout for desktop, tablet and mobile"
        ],
        technologies: [
            "Responsive Web Design",
            "Product Catalogue",
            "WhatsApp Ordering",
            "Bale Ordering"
        ],
        links: {
            live: "https://stickerbenzi.ir/",
            github: ""
        },
        cover: "assets/images/projects/stickerbenzi/screen-01.webp",
        gallery: [
            {
                src: "assets/images/projects/stickerbenzi/screen-01.webp",
                alt: "StickerBenzi homepage with custom sticker introduction"
            },
            {
                src: "assets/images/projects/stickerbenzi/screen-02.webp",
                alt: "StickerBenzi four-step ordering guide and delivery information"
            },
            {
                src: "assets/images/projects/stickerbenzi/screen-03.webp",
                alt: "StickerBenzi product catalogue with search and product categories"
            }
        ],
        responsive: true,
        featured: true,
        note: "Orders are coordinated through WhatsApp and Bale; this project is presented as a direct-order storefront rather than an integrated online payment checkout."
    },
    {
        slug: "akam-cafe",
        title: "AKAM Cafe",
        shortTitle: "AKAM Cafe",
        category: "Hospitality",
        eyebrow: "SPECIALTY COFFEE WEBSITE",
        status: "Live on GitHub Pages",
        summary: "A refined digital presence for AKAM Coffee & Roastery, presenting the café’s identity, menu, story and location in a responsive experience.",
        overview: "AKAM Cafe is a specialty coffee website designed to introduce the café and make its key destinations easy to explore. The site guides visitors from the homepage to the digital menu, brand story and location information.",
        challenge: "Create a distinctive café identity online and make menu discovery, brand storytelling and location details accessible without overwhelming the visitor.",
        solution: "A calm editorial visual system, warm café imagery and a focused navigation structure connect the homepage with dedicated menu, about and location pages.",
        contribution: "Website structure and frontend implementation, visual presentation, navigation between the café pages and responsive page layouts.",
        features: [
            "Specialty coffee homepage and brand introduction",
            "Dedicated digital menu with product categories",
            "Café story and brand presentation",
            "Location and contact information",
            "Clear navigation between the main website pages",
            "Responsive layouts for desktop, tablet and mobile"
        ],
        technologies: [
            "HTML5",
            "CSS3",
            "Vanilla JavaScript",
            "Responsive Web Design"
        ],
        links: {
            live: "https://parhamyeganeh.github.io/Akam-Cafe/",
            github: "https://github.com/ParhamYeganeh/Akam-Cafe"
        },
        cover: "assets/images/projects/akam-cafe/screen-01.webp",
        gallery: [
            {
                src: "assets/images/projects/akam-cafe/screen-01.webp",
                alt: "AKAM Cafe homepage and specialty coffee brand introduction"
            },
            {
                src: "assets/images/projects/akam-cafe/screen-02.webp",
                alt: "AKAM Cafe digital menu with drink categories and product cards"
            },
            {
                src: "assets/images/projects/akam-cafe/screen-03.webp",
                alt: "AKAM Cafe introduction and café location content"
            }
        ],
        responsive: true,
        featured: true,
        note: "The repository contains the frontend website source. The live link opens the published GitHub Pages version."
    },
    {
        slug: "fitness",
        title: "FITNESS",
        shortTitle: "FITNESS",
        category: "Fitness Platform",
        eyebrow: "FITNESS & TRAINING PLATFORM",
        status: "Live frontend preview",
        summary: "A responsive fitness platform concept with training programmes, trainer profiles, membership plan previews and a full-stack Node.js project repository.",
        overview: "FITNESS is a fitness and training platform that helps visitors explore training programmes, discover trainer profiles and compare membership plan concepts through a dark, blue-accented interface.",
        challenge: "Organize different fitness journeys, trainer information and programme content into a coherent interface that remains easy to navigate across screen sizes.",
        solution: "The frontend brings together a landing page, programme catalogue, trainer cards, informational sections and membership plan previews. The source repository also contains a Node.js and Express backend structure with SQLite, authentication and dashboard/admin areas.",
        contribution: "Frontend interface and responsive layouts, project structure and full-stack implementation represented in the public source repository.",
        features: [
            "Training programme discovery and programme details",
            "Trainer profiles and specializations",
            "Membership plan presentation",
            "Public pages for home, about, pricing and contact",
            "Responsive dark interface for desktop and mobile",
            "Repository includes REST API, authentication, user dashboard and admin areas"
        ],
        technologies: [
            "HTML5",
            "CSS3",
            "Vanilla JavaScript",
            "Node.js",
            "Express.js",
            "SQLite",
            "REST API"
        ],
        links: {
            live: "https://parhamyeganeh.github.io/FITNESS/",
            github: "https://github.com/ParhamYeganeh/FITNESS"
        },
        cover: "assets/images/projects/fitness/screen-01.webp",
        gallery: [
            {
                src: "assets/images/projects/fitness/screen-01.webp",
                alt: "FITNESS homepage with dark blue fitness platform design"
            },
            {
                src: "assets/images/projects/fitness/screen-02.webp",
                alt: "FITNESS trainer profiles and coaching cards"
            },
            {
                src: "assets/images/projects/fitness/screen-03.webp",
                alt: "FITNESS training programme cards and filters"
            }
        ],
        responsive: true,
        featured: true,
        note: "The GitHub Pages URL is the public frontend preview. The repository README describes the Node.js/Express/SQLite backend as a local-run project; membership prices are demonstration content and real payment processing is not implemented."
    }
];
