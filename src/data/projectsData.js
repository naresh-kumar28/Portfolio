export const projectsData = [
  {
    id: 1,
    projectName: "DevTech Blogs",
    appType: "Full-Stack Web App",
    projectAbout: "I built DevTech Blogs, a full-stack blog platform using Django, Python, and Tailwind CSS, focusing on creating a clean and responsive user interface. The project features 23+ dynamic routes for public browsing and backend management, along with a custom Admin Dashboard supporting complete CRUD operations for users, categories, and posts. It includes Role-Based Access Control (RBAC) for secure authentication, a multi-field search engine built with Django ORM Q objects, and dynamic Context Processors for global site navigation and automated slug generation. For production, the platform uses Cloudinary for image hosting, WhiteNoise for static asset compression, and automated deployment scripts for cloud hosting.",
    technology: "HTML, Tailwind-Css, Django",
    imageUrl: "/images/devtech_blog.png",
    projectUrl: "https://devtechblogs.nareshdev.in/",
    githubUrl: "https://github.com/naresh-kumar28/Blogs",
    createdAt: "2026-02-15"
  },
  {
    id: 2,
    projectName: "Bishwas IT Solution",
    appType: "Full-Stack Web App",
    projectAbout: "Developed Bishwas-IT Solution, a full-stack e-commerce and hardware service platform architected with 99+ HTTP/REST routes across 9 modular Django applications (accounts, cart, store, services, admin, etc.). It features a guest user session cart with seamless authentication migration, automatically merging guest cart items into authenticated user accounts upon login or registration. I implemented a high-performance, dynamic UI using HTMX and Alpine.js across 200+ HTML templates (300+ HTMX attributes), enabling SPA-like live search, infinite scroll, async cart updates, and instant checkout modals without full page reloads. The project also includes Razorpay Payment Gateway integration with dynamic invoicing, cryptographic HMAC signature verification, tax/shipping logic engines, and promo code validation. I built a custom admin and operations dashboard with real-time inventory stock metrics, order status workflows, customer CRM, and hardware service lead management, backed by 18 relational database models with optimized ORM queries (select_related, prefetch_related).",
    technology: "HTML, Tailwind-CSS, HTMX, Alpine.js, Django",
    imageUrl: "/images/bishwas_it.png",
    projectUrl: "https://bishwasitsolution.nareshdev.in/",
    githubUrl: "https://github.com/naresh-kumar28/Bishwas_it",
    createdAt: "2026-01-20"
  },
  {
    id: 3,
    projectName: "BookWorm",
    appType: "Full-Stack Web App",
    projectAbout: "I built BookWorm, a scalable e-commerce platform using Django 6.0 and Python, featuring a modular architecture with 95+ dynamic endpoints for catalog management, user accounts, and order processing. The project includes OAuth 2.0 Google Social Authentication via Django-Allauth, along with custom Role-Based Access Control (RBAC) decorators to secure user data and restrict administrative operations. I integrated the Razorpay Payment Gateway with HMAC-SHA256 signature verification, server-side transaction logging, and automated payment status updates. The platform also has a custom Admin Control Panel supporting complete CRUD operations across 10+ business entities, including inventory, coupon engines, order lifecycle management, and user roles, with optimized search and filtering using complex Django ORM queries (Q objects, aggregations, annotations). For media and communication, I used the Cloudinary API for cloud image hosting and SMTP for automated order receipts and inquiries.",
    technology: "HTML , Tailwind-CSS, JS, Django",
    imageUrl: "/images/bookworm.png",
    projectUrl: "https://bookworm.nareshdev.in/",
    githubUrl: "https://github.com/naresh-kumar28/Book",
    createdAt: "2026-03-01"
  },

  {
    id: 4,
    projectName: "ComCare",
    appType: "Mobile-First Web App",
    projectAbout: "Developed ComCare, a full-stack e-commerce and hardware service platform architected with 99+ HTTP/REST routes across 9 modular Django applications (accounts, cart, store, services, admin, etc.). It features a guest user session cart with seamless authentication migration, automatically merging guest cart items into authenticated user accounts upon login or registration. I implemented a high-performance, dynamic UI using HTMX and Alpine.js across 200+ HTML templates (300+ HTMX attributes), enabling SPA-like live search, infinite scroll, async cart updates, and instant checkout modals without full page reloads. The project also includes Razorpay Payment Gateway integration with dynamic invoicing, cryptographic HMAC signature verification, tax/shipping logic engines, and promo code validation. I built a custom admin and operations dashboard with real-time inventory stock metrics, order status workflows, customer CRM, and hardware service lead management, backed by 18 relational database models with optimized ORM queries (select_related, prefetch_related).",
    technology: "HTML, Tailwind-CSS, HTMX, Alpine.js, Django",
    imageUrl: "/images/comcare.png",
    projectUrl: "https://comcare.cc/",
    githubUrl: "https://github.com/naresh-kumar28/comcare_v1",
    createdAt: "2026-09-12"
  },

  {
    id: 5,
    projectName: "CRMS Billing",
    appType: "Mobile-First Web App",
    projectAbout: "CRMS Billing POS is a multi-tenant SaaS-based Universal Retail ERP and Billing System designed for businesses ranging from small retail shops to large shopping malls. It features mobile-first POS billing, GST invoicing, universal product catalog, multi-branch management, warehouse management, inventory tracking, supplier management, purchase management, customer dues, financial reporting, subscription management, and role-based access control. The platform is designed to support future omnichannel retail and e-commerce integration.",
    technology: "React.js, Vite, Tailwind CSS, JavaScript, Python, Django, Django REST Framework (DRF), PostgreSQL, SQLite, Redis, Zustand, TanStack Query, Razorpay, JWT Authentication, ReportLab, REST APIs, Git & GitHub.",
    imageUrl: "/images/crms_billing.png",
    projectUrl: "https://billing-pos.crmstech.com/",
    githubUrl: "https://github.com/crmstech/CRMS_Billing_POS",
    createdAt: "2026-09-27"
  },

  {
    id: 6,
    projectName: "Nitish Flower Decoration",
    appType: "Mobile-First Web App",
    projectAbout: "Built a full-stack wedding and event flower decoration platform for Nitish Flower & Decoration (Purnea, Bihar) with a responsive, mobile-first UI and a custom-branded CMS admin dashboard. Features include a dynamic hero showcase, categorized services, a filterable photo gallery with bulk upload support, instant WhatsApp booking enquiry handover with form validation, dynamic SEO with Open Graph and JSON-LD LocalBusiness schema, and cloud-hosted media management.",
    technology: "React 19, Vite, Tailwind CSS v4, React Router, React Hook Form, Zod, React Helmet Async, Django 6, Django REST Framework, Django Jazzmin, PostgreSQL (Neon), Cloudinary, WhiteNoise, Vercel",
    imageUrl: "/images/nitish_decoration.png",
    projectUrl: "https://nitishflowerdecoration.nareshdev.in/",
    githubUrl: "https://github.com/naresh-kumar28/Nitish_Flower_-_Decoration",
    createdAt: "2026-12-01"
  },

  {
    id: 7,
    projectName: "Purnea Gurukulam",
    appType: "Mobile-First Web App",
    projectAbout: "Purnia Gurukulam is a full-stack bilingual (Hindi & English) web platform and administration system built for a traditional Indian Gurukul institution. It combines a mobile-first responsive public portal—featuring dynamic CMS pages, education programs, Acharya profiles, gallery, notices, online student admission applications, and Razorpay/UPI donations with instant PDF receipts—with a customized Django Jazzmin admin panel for managing students, attendance, QR-enabled student ID cards, admissions, donations, and Gemini AI-assisted Hindi content.",
    technology: "React, Vite, Tailwind CSS, React Router, TanStack React Query, React Hook Form, Zod, i18next, Django, Django REST Framework, PostgreSQL, Django Jazzmin, Razorpay, Cloudinary, ReportLab, Django OTP (MFA), Gemini AI, Vercel",
    imageUrl: "/images/gurukul.png",
    projectUrl: "https://purniagurukulam.nareshdev.in/",
    githubUrl: "https://github.com/naresh-kumar28/purnia-gurukulam",
    createdAt: "2026-12-02"
  },

  {
    id: 8,
    projectName: "Kiran Vikas Foundation",
    appType: "Full-Stack Web App",
    projectAbout: "Built a full-stack bilingual (English & Hindi) NGO Management Platform and Public Portal for Kiran Karuna Vikas Foundation (kkvfoundation.in). Includes a public website for welfare schemes, ground projects, community events, volunteer sign-ups, and online donations; automated financial-year PDF donation receipts, volunteer appreciation/participation certificates, and pocket QR-verified Volunteer ID Cards with public QR verification; a self-service Beneficiary/Volunteer Portal; and a 12-role RBAC Admin Panel with field-level PII masking, append-only project ledger, audit logging, optional TOTP 2FA, and interactive Recharts analytics.",
    technology: "React 18, Vite, Tailwind CSS v4, TanStack React Query, React Router, React Hook Form, Zod, Recharts, Django 5, Django REST Framework, PostgreSQL, JWT (HttpOnly Cookies + SimpleJWT), FPDF2, QRCode, Cryptography (Fernet), PyOTP, Pytest, Vitest",
    imageUrl: "/images/kiran_vikas_ngo.png",
    projectUrl: "https://kkvfoundation.in/",
    githubUrl: "https://github.com/crmstech/Kiran_Karuna_Vikas_Foundation",
    createdAt: "2026-10-27"
  },

  {
    id: 9,
    projectName: "Purnea Grand Villas",
    appType: "Mobile-First Web App",
    projectAbout: "An Apple-style, scroll-driven luxury architectural walkthrough built around a 784-frame HTML5 Canvas image sequence. Features a blocking 150-frame preloader with non-blocking background caching, Lenis smooth scrolling synced to a single pinned GSAP ScrollTrigger, glassmorphism room overlays with mouse parallax, a floating room progress navigator, custom cursor, and subtle film grain/vignette polish at 60 FPS.",
    technology: "Next.js, React, TypeScript, Tailwind CSS, GSAP (ScrollTrigger), Lenis, HTML5 Canvas",
    imageUrl: "/images/purnea_villas.png",
    projectUrl: "https://purneavillas.nareshdev.in/",
    githubUrl: "https://github.com/naresh-kumar28/villa-scroll",
    createdAt: "2026-12-12"
  },

  {
    id: 10,
    projectName: "Hotel Park Square",
    appType: "Full-Stack Web App",
    projectAbout: "A cinematic, scroll-driven website for Hotel Park Square in Purnea, Bihar, featuring an interactive HTML5 Canvas walkthrough across 1,152 optimized WebP frames with adaptive frame caching and chapter navigation (exterior, entrance, rooms, dining, and terrace). Includes an editorial gallery, smooth scroll choreography, and a prefilled WhatsApp booking enquiry flow.",
    technology: "React 19, Vite, Tailwind CSS, GSAP (ScrollTrigger), Lenis, HTML5 Canvas, Lucide React, Vercel",
    imageUrl: "/images/hotel_parksquare.png",
    projectUrl: "https://hotelparksquare.nareshdev.in/",
    githubUrl: "https://github.com/naresh-kumar28/hotel-park-square",
    createdAt: "2026-12-12"
  },

  {
    id: 11,
    projectName: "Bipin Decor",
    appType: "Full-Stack Web App",
    projectAbout: "A full-stack service and portfolio web application built for Bipin Decor, an interior decoration and home renovation business. It features a modern, responsive storefront showcasing interior services, categorized project galleries, customer ratings and reviews, consultation booking, service/project enquiry forms, SEO optimization, and a floating WhatsApp CTA. It also includes a secure JWT-authenticated Admin Dashboard with analytics charts, bookings and enquiries management, full CRUD for projects/services/categories/reviews, and a dynamic CMS to customize website sections and branding.",
    technology: "React.js, Vite, Tailwind CSS, React Router, Axios, Chart.js, Framer Motion, Django, Django REST Framework, SimpleJWT, SQLite / PostgreSQL, Cloudinary, Docker, Nginx",
    imageUrl: "/images/bipin_decor.png",
    projectUrl: "https://bipindecor.nareshdev.in/",
    githubUrl: "https://github.com/naresh-kumar28/Bipin_Decor",
    createdAt: "2026-06-04"
  },

  {
    id: 12,
    projectName: "WasteChakra",
    appType: "Full-Stack Web App",
    projectAbout: "WasteChakra is a full-stack AI-powered waste management and circular economy platform featuring an interactive Material Recovery Facility (MRF) optical sorting simulation, real-time computer vision waste classification (Google Gemini Vision + local HSV/texture optical fallback), crowdsourced AI model training, Leaflet-based geolocation for waste reporting and pickup scheduling, role-based dashboards (Citizen, Collector, Business, Facility Manager, Admin), and a gamified Chakra Points & daily streak rewards system with community cleanup drives.",
    technology: "React 18, Vite, Tailwind CSS v4, Three.js, Leaflet, Lucide React, Django 6.1, Django REST Framework, SimpleJWT, PostgreSQL / SQLite, Google Gemini Vision API, Pillow, PyTorch, Transformers",
    imageUrl: "/images/wastechakra.png",
    projectUrl: "https://waste-chakra.vercel.app/",
    githubUrl: "",
    createdAt: "2026-09-04"
  },

  {
    id: 13,
    projectName: "Carrersync",
    appType: "Full-Stack Web App",
    projectAbout: "CareerSync is a full-stack career readiness platform connecting students, academic institutions, and industry partners to bridge the gap between academic learning and job-market skills. It features role-based dashboards, skill assessments, AI-powered career guidance and skill-gap analysis, course recommendations, and job/internship tracking.",
    technology: "React, Vite, Redux Toolkit, Tailwind CSS, Django, Django REST Framework, JWT, PostgreSQL / SQLite",
    imageUrl: "/images/careersync.png",
    projectUrl: "",
    githubUrl: "https://github.com/md-sonu07/careersync",
    createdAt: "2026-07-12"
  },

  {
    id: 14,
    projectName: "Spotly",
    appType: "Full-Stack Web App",
    projectAbout: "Spotly is a map-driven full-stack platform for booking rides, tracking trips in real time, exploring local spots, and searching homes to rent or buy. It features JWT-based authentication and dedicated role-based portals for Users, Riders, Property/Spot Owners, and Admins.",
    technology: "React, Vite, Tailwind CSS, Redux Toolkit, React Router, MapLibre GL, Django, Django REST Framework, SimpleJWT, PostgreSQL",
    imageUrl: "/images/spotly.png",
    projectUrl: "https://spotly-flax.vercel.app",
    githubUrl: "",
    createdAt: "2026-08-12"
  },

  // {
  //   id: 15,
  //   projectName: "Social Media Platform",
  //   projectAbout: "",
  //   technology: "",
  //   imageUrl: "/images/comcare.png",
  //   projectUrl: "",
  //   githubUrl: "",
  //   createdAt: "2026-09-12"
  // },

  {
    id: 16,
    projectName: "Expense Tracking",
    projectAbout: "A full-stack personal expense tracking web application that helps users manage daily expenses, organize spending by custom categories, filter transactions by date or search terms, and visualize monthly analytics through an interactive dashboard with category breakdowns. Includes secure JWT authentication, email OTP verification, password reset flows, and Google OAuth sign-in.",
    technology: "React, Vite, Tailwind CSS, Recharts, Axios, Django, Django REST Framework, SimpleJWT, PostgreSQL (Neon), Google OAuth, Vercel",
    imageUrl: "/images/expense_tracker.png",
    projectUrl: "https://trackexpenses.nareshdev.in/",
    githubUrl: "https://github.com/naresh-kumar28/expense_tracking",
    createdAt: "2026-09-12"
  },

  // {
  //   id: 17,
  //   projectName: "DR Mitra",
  //   appType: "Full-Stack Web App",
  //   projectAbout: "A full-stack healthcare and diagnostic services platform that enables users to discover verified doctors and pathology labs, book appointments and lab tests, order medicines online, and manage digital health records and reports through a fast, responsive web experience with role-based dashboards and secure online payments.",
  //   technology: "Next.js, React, TypeScript, Tailwind CSS, Redux Toolkit, Zustand, Python, Django, Django REST Framework, JWT Authentication, Celery, Redis, PostgreSQL/SQLite, Razorpay, ImageKit",
  //   imageUrl: "/images/drmitra.png",
  //   projectUrl: "https://www.drmitra.in/",
  //   githubUrl: "",
  //   createdAt: "2026-11-12"
  // },

];
