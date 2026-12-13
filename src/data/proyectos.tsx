import { FiltroProyecto, Proyecto } from "@/interfaces/proyecto";

const GITHUB = "https://github.com/EduardoVazquez1881";

/**
 * Filtros que se muestran en la UI (en este orden).
 * Los filtros sin proyectos se ocultan automáticamente.
 */
export const filtros: FiltroProyecto[] = [
    { id: "todos", label: "Todos" },
    { id: "fullstack", label: "Fullstack" },
    { id: "backend", label: "Backend" },
    { id: "movil", label: "Móvil" },
    { id: "frontend", label: "Frontend" },
    { id: "sistemas", label: "Sistemas" },
    { id: "estatico", label: "Estáticos" },
];

/**
 * Lista de proyectos. Para agregar uno nuevo, solo añade un objeto aquí.
 *
 * Imágenes: colócalas en /public/image/proyectos/ y agrégalas así:
 *   imagenes: ["/image/proyectos/nutriai/01-onboarding-personal.png", ...],
 */
export const proyectos: Proyecto[] = [
    {
        id: "scraper-job",
        titulo: "JobHunter AI",
        descripcion:
            "Plataforma full stack de scraping multi-fuente y análisis semántico ATS con procesamiento por lotes en LLMs, deduplicación en SQLite, mini-CRM y exportación de CV adaptado (PDF/DOCX).",
        categorias: ["fullstack", "backend"],
        tecnologias: ["FastAPI", "React", "Python", "Playwright", "SQLite", "Gemini / DeepSeek", "Docker"],
        repositorio: `${GITHUB}/scraper_job`,
        destacado: true,
        anio: 2026,
        ajusteImagen: "cover",
        imagenes: [
            "/image/proyectos/jobhunter/01-vacantes-match.png",
            "/image/proyectos/jobhunter/02-busqueda-config.png",
        ],
    },
    {
        id: "residencia-tda",
        titulo: "Seguimiento Colaborativo TEA",
        descripcion:
            "Plataforma multiplataforma (móvil y web) para centralizar bitácoras, plantillas dinámicas, notificaciones en tiempo real y reportes PDF entre tutores, docentes sombra y terapeutas.",
        categorias: ["fullstack", "movil", "frontend"],
        tecnologias: ["React Native", "Expo", "TypeScript", "Supabase", "PostgreSQL"],
        repositorio: `${GITHUB}/residencia_TDA`,
        demo: "https://residencia-tda.vercel.app",
        destacado: true,
        anio: 2026,
        ajusteImagen: "contain",
        imagenes: [
            "/image/proyectos/residencia-tda/01-dashboard-inicio.jpg",
            "/image/proyectos/residencia-tda/02-nuevo-alumno.jpg",
            "/image/proyectos/residencia-tda/03-plantillas-menu.jpg",
            "/image/proyectos/residencia-tda/04-mis-plantillas.jpg",
            "/image/proyectos/residencia-tda/05-wizard-plantilla.jpg",
            "/image/proyectos/residencia-tda/06-seleccionar-caso.png",
            "/image/proyectos/residencia-tda/07-registrar-bitacora.jpg",
            "/image/proyectos/residencia-tda/08-reportes-historial.jpg",
        ],
    },
    {
        id: "gym-app",
        titulo: "GymApp Desktop",
        descripcion:
            "Sistema de escritorio para administración integral de gimnasios: control de accesos (check-in), membresías, inventario de máquinas, usuarios, reportes y respaldos locales.",
        categorias: ["fullstack", "sistemas"],
        tecnologias: ["Electron", "React", "SQLite", "Tailwind CSS", "Node.js"],
        repositorio: `${GITHUB}/GYM_APP`,
        destacado: true,
        anio: 2025,
        ajusteImagen: "cover",
        imagenes: [
            "/image/proyectos/gym-app/01-dashboard-v2.png",
            "/image/proyectos/gym-app/02-busqueda-rapida.png",
            "/image/proyectos/gym-app/03-checkin-entrada.png",
            "/image/proyectos/gym-app/04-checkin-denegado.png",
            "/image/proyectos/gym-app/05-usuarios.png",
            "/image/proyectos/gym-app/06-nuevo-usuario.png",
            "/image/proyectos/gym-app/07-membresias.png",
            "/image/proyectos/gym-app/08-nueva-membresia.png",
            "/image/proyectos/gym-app/09-membresias-vacio.png",
            "/image/proyectos/gym-app/10-usuarios-sistema.png",
            "/image/proyectos/gym-app/11-config-temas.png",
            "/image/proyectos/gym-app/12-config-datos.png",
            "/image/proyectos/gym-app/13-config-cuenta.png",
        ],
    },
    {
        id: "NutriAI",
        titulo: "NutriAI",
        descripcion:
            "Aplicación móvil de nutrición personalizada asistida por IA multimodal para cálculo calórico, control de alergias y reconocimiento de ingredientes por fotografía.",
        categorias: ["movil"],
        tecnologias: ["React Native", "Expo", "TypeScript", "Gemini Vision"],
        repositorio: `${GITHUB}/NutriAI`,
        anio: 2025,
        ajusteImagen: "contain",
        imagenes: [
            "/image/proyectos/nutriai/01-onboarding-personal.png",
            "/image/proyectos/nutriai/02-objetivos-calorias.png",
            "/image/proyectos/nutriai/03-alergias-restricciones.png",
            "/image/proyectos/nutriai/04-home-dashboard.png",
            "/image/proyectos/nutriai/05-analisis-ingredientes.png",
        ],
    },
    {
        id: "compilador",
        titulo: "Compilador C++ a x86",
        descripcion:
            "Compilador completo de 4 fases (léxico, sintáctico, semántico con tabla de símbolos y generación de código objeto ensamblador x86 compatible con NASM).",
        categorias: ["sistemas"],
        tecnologias: ["C++", "Ensamblador x86", "NASM"],
        repositorio: `${GITHUB}/compilador`,
        anio: 2025,
    },
    {
        id: "reposteria-js",
        titulo: "Repostería JS",
        descripcion:
            "Sitio web para una repostería con catálogo de productos y diseño adaptable a cualquier dispositivo.",
        categorias: ["estatico", "frontend"],
        tecnologias: ["TypeScript", "CSS"],
        repositorio: `${GITHUB}/Reposteriajs`,
        demo: "https://reposteriajs.vercel.app",
    },
    {
        id: "bot-twitch",
        titulo: "Bot de Twitch",
        descripcion:
            "Bot para canales de Twitch que responde a comandos e interactúa con el chat en tiempo real.",
        categorias: ["backend"],
        tecnologias: ["JavaScript", "Node.js"],
        repositorio: `${GITHUB}/bot_twitch`,
    },
];
