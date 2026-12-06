# SASIDHAR — Interactive 3D Developer Portfolio

[![Live Demo](https://img.shields.io/badge/Live%20Portfolio-Vercel-000000?style=for-the-badge&logo=vercel)](https://sasidhar-portfolio-sigma.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-sasidhar747-181717?style=for-the-badge&logo=github)](https://github.com/sasidhar747)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Sasidhar%20Sai%20Varma-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/sasidhar-sai-varma-gamini/)

**Live Portfolio:** [https://sasidhar-portfolio-sigma.vercel.app](https://sasidhar-portfolio-sigma.vercel.app)

Interactive 3D developer portfolio of **Gamini Sasidhar Sai Varma (SASIDHAR)** — 4th-year B.Tech Information Technology undergraduate at Vel Tech Rangarajan Dr. Sagunthala R&D Institute of Science and Technology, aspiring Full Stack Developer, Software Engineer, and AI enthusiast.

---

## Features

- **Interactive 3D Hero & Project Scenes (Three.js):** Glossy chrome sphere, iridescent glass orb, orbital rings, particle field, and custom 3D visualizations per project with lazy WebGL mounting (`IntersectionObserver`), `webglcontextlost` recovery, and graceful CSS/SVG fallbacks.
- **Quick Resume Summary & Print-to-PDF:** One-click recruiter resume modal (`Quick Resume`) with `@media print` formatting to view or save a clean 1-page PDF summary.
- **Tech Constellation (`Skills`):** Interactive orbital view and full category matrix covering programming languages, frontend, backend, databases, tools/cloud, and emerging AI/GenAI technologies.
- **Project Showcase & Detail Modals:** Filterable showcase (`All`, `Academic 3D IoT`, `Full Stack Web`, `Java & Backend`) with architecture details, features, team/supervisor credits, and GitHub links.
- **Experience, Certifications & Education:** Highlights internship work as an *AI-Integrated Full Stack Developer Intern* at Arete IT Solutions, verified IBM/Mendix/MongoDB certifications, and academic timeline.
- **Recruiter-Ready Contact Flow:** Direct email banner with one-click **Copy Email**, **Open Email App**, and **Copy Message**, plus optional Supabase persistence ([`supabase/schema.sql`](./supabase/schema.sql)).
- **Dark & Light Themes + Accessibility:** Persistent theme switcher, reduced-motion support, keyboard navigation, and responsive desktop/mobile layouts.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite 6, Tailwind CSS v4, Framer Motion, Lucide React |
| **3D Graphics** | Three.js (`WebGLRenderer`, `RoomEnvironment`, `PMREMGenerator`) |
| **Database (Optional)** | Supabase (`@supabase/supabase-js`) with Row Level Security |
| **Deployment** | Vercel (`vercel.json`) |

---

## Featured Projects

1. **Smart Regulator for Domestic LPG Cylinders** — *Academic Team Project (Minor Project II)* · ESP32, MQ-2 Gas Sensor, Load Cell, HX711, 12V Solenoid Valve, Blynk IoT
2. **Cold Chain Monitoring System Using Blockchain for Food Safety** — *Academic Team Project (Minor Project I)* · IoT, Wireless Sensor Networks, Blockchain
3. **SkillVerse Academy Marketplace** — [GitHub](https://github.com/sasidhar747/FSAD-Milestone-Project-1) · Node.js, Express.js, HTML5, CSS3, JavaScript, REST APIs
4. **Smart Clinic Management System (SCMS)** — [GitHub](https://github.com/sasidhar747/clinical) · Java 17, Spring Boot 3.2, MySQL, MongoDB, JWT, Docker
5. **Smart Campus Event Management System** — [GitHub](https://github.com/sasidhar747/smart-campus) · Java 17, Spring Boot 3.2, Spring MVC, Spring Security, Thymeleaf
6. **Hotel Reservation System** — [GitHub](https://github.com/sasidhar747/CodeAlpha-Hotel-booking-reservation) · Java, Object-Oriented Programming, Java File I/O

---

## Local Development

```bash
# 1. Clone the repository
git clone https://github.com/sasidhar747/portfolio3D.git
cd portfolio3D

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Build for production
npm run build
```

### Optional: Supabase Contact Storage

The contact form works out of the box with email draft & copy support. If you also want submissions stored in Supabase:

1. Copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (and add them in Vercel Project Settings).
2. Run [`supabase/schema.sql`](./supabase/schema.sql) once in the Supabase SQL Editor to create the `contact_messages` table and RLS policies.

---

## Contact

- **Email:** [sasidharsaivarma@gmail.com](mailto:sasidharsaivarma@gmail.com)
- **GitHub:** [github.com/sasidhar747](https://github.com/sasidhar747)
- **LinkedIn:** [linkedin.com/in/sasidhar-sai-varma-gamini](https://www.linkedin.com/in/sasidhar-sai-varma-gamini/)
