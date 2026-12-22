import type { ComponentType } from "react";
import { getSkills } from "@data/skills";
import { BLUE_LIGHT } from "@/constants/theme";
import {
   SiPython,
   SiJavascript,
   SiTypescript,
   SiCplusplus,
   SiGo,
   SiR,
   SiHtml5,
   SiGnubash,
   SiMysql,
   SiPostgresql,
   SiMongodb,
   SiRedis,
   SiSqlite,
   SiReact,
   SiNextdotjs,
   SiVite,
   SiTailwindcss,
   SiThreedotjs,
   SiFramer,
   SiRedux,
   SiMui,
   SiNodedotjs,
   SiExpress,
   SiFastapi,
   SiTerraform,
   SiDocker,
   SiKubernetes,
   SiAnsible,
   SiGithubactions,
   SiJenkins,
   SiTensorflow,
   SiPytorch,
   SiScikitlearn,
   SiPandas,
   SiOpencv,
   SiJupyter,
   SiPostman,
   SiFigma,
   SiSonarqubeserver,
   SiGit,
   SiAnthropic,
   SiGithubcopilot,
   SiAstro,
   SiGraphql,
   SiLinux,
   SiUnity,
   SiVercel,
   SiGooglechrome,
   SiPytest,
   SiPacker,
   SiApacheairflow,
   SiPrefect,
   SiKeras,
   SiOllama,
   SiJsonwebtokens,
   SiSqlalchemy,
   SiDrizzle,
   SiMongoose,
   SiNeon,
   SiShadcnui,
   SiReactrouter,
   SiPreact,
   SiVuedotjs,
   SiChartdotjs,
   SiAxios,
   SiLucide,
   SiCloudflareworkers,
   SiCloudflare,
   SiRender,
   SiGithubpages,
   SiPnpm,
   SiEsbuild,
} from "react-icons/si";
import { FaJava, FaAws } from "react-icons/fa";
import { TbBrandCSharp, TbBrandVscode, TbApi } from "react-icons/tb";
import {
   Database,
   Workflow,
   ArrowLeftRight,
   FileCode2,
   Brain,
   Network,
   Sparkles,
   Layers,
   Bot,
   MousePointer2,
   Plug,
   Binary,
   Boxes,
   Cpu,
   Wrench,
   Crown,
   Puzzle,
   MessageCircle,
   Users,
   Lightbulb,
   Shuffle,
   Cloud,
   GitFork,
   Gamepad2,
   GitPullRequest,
   FlaskConical,
   ShieldCheck,
   ScanSearch,
   Shield,
   Bird,
   CloudUpload,
   MessageSquareText,
   ChartLine,
   Scale,
   BrainCircuit,
   Radio,
   KeyRound,
   Upload,
   Waypoints,
   Rocket,
} from "lucide-react";

interface IconProps {
   size?: number;
   color?: string;
   style?: React.CSSProperties;
}

export interface SkillIcon {
   Icon: ComponentType<IconProps>;
   color: string;
}

const BLUE = BLUE_LIGHT;
const AWS_ORANGE = "#FF9900";

/**
 * Brand glyph + official brand color per skill (Simple Icons / FA / Tabler).
 * Concept skills fall back to lucide glyphs in the site blue.
 * Colors are lightened where the official brand color would vanish on the
 * near-black canvas (C++, SQLite, Pandas).
 */
const SKILL_ICONS: Record<string, SkillIcon> = {
   // Languages
   Python: { Icon: SiPython, color: "#3776AB" },
   JavaScript: { Icon: SiJavascript, color: "#F7DF1E" },
   TypeScript: { Icon: SiTypescript, color: "#3178C6" },
   "C++": { Icon: SiCplusplus, color: "#649AD2" },
   Java: { Icon: FaJava, color: "#ED8B00" },
   SQL: { Icon: Database, color: BLUE },
   HCL: { Icon: SiTerraform, color: "#844FBA" },
   Bash: { Icon: SiGnubash, color: "#4EAA25" },
   Go: { Icon: SiGo, color: "#00ADD8" },
   "C#": { Icon: TbBrandCSharp, color: "#8B72E9" },
   R: { Icon: SiR, color: "#276DC3" },
   "HTML/CSS": { Icon: SiHtml5, color: "#E34F26" },

   // Frontend
   React: { Icon: SiReact, color: "#61DAFB" },
   "Next.js": { Icon: SiNextdotjs, color: "#FFFFFF" },
   Astro: { Icon: SiAstro, color: "#FF5D01" },
   Vite: { Icon: SiVite, color: "#646CFF" },
   "Tailwind CSS": { Icon: SiTailwindcss, color: "#38BDF8" },
   "Three.js": { Icon: SiThreedotjs, color: "#FFFFFF" },
   Motion: { Icon: SiFramer, color: "#F5F5F5" },
   Redux: { Icon: SiRedux, color: "#764ABC" },
   MUI: { Icon: SiMui, color: "#007FFF" },
   "shadcn/ui": { Icon: SiShadcnui, color: "#FFFFFF" },
   "React Router": { Icon: SiReactrouter, color: "#F44250" },
   Preact: { Icon: SiPreact, color: "#9B6BE0" },
   Vue: { Icon: SiVuedotjs, color: "#4FC08D" },
   "Chart.js": { Icon: SiChartdotjs, color: "#FF6384" },
   Axios: { Icon: SiAxios, color: "#8C6BF0" },
   Lucide: { Icon: SiLucide, color: "#F56565" },

   // Backend & databases
   "Node.js": { Icon: SiNodedotjs, color: "#5FA04E" },
   "Express.js": { Icon: SiExpress, color: "#FFFFFF" },
   FastAPI: { Icon: SiFastapi, color: "#009688" },
   "REST API": { Icon: TbApi, color: BLUE },
   GraphQL: { Icon: SiGraphql, color: "#E10098" },
   MongoDB: { Icon: SiMongodb, color: "#47A248" },
   PostgreSQL: { Icon: SiPostgresql, color: "#699ECA" },
   MySQL: { Icon: SiMysql, color: "#4479A1" },
   Redis: { Icon: SiRedis, color: "#FF4438" },
   SQLite: { Icon: SiSqlite, color: "#6BB3DE" },
   WebSockets: { Icon: Radio, color: BLUE },
   JWT: { Icon: SiJsonwebtokens, color: "#FB015B" },
   OAuth: { Icon: KeyRound, color: BLUE },
   Multer: { Icon: Upload, color: BLUE },
   SQLAlchemy: { Icon: SiSqlalchemy, color: "#E2533A" },
   "Drizzle ORM": { Icon: SiDrizzle, color: "#C5F74F" },
   Mongoose: { Icon: SiMongoose, color: "#E35B5B" },
   Neon: { Icon: SiNeon, color: "#00E599" },

   // DevOps & IaC
   Terraform: { Icon: SiTerraform, color: "#844FBA" },
   Docker: { Icon: SiDocker, color: "#2496ED" },
   Kubernetes: { Icon: SiKubernetes, color: "#326CE5" },
   Ansible: { Icon: SiAnsible, color: "#EE4444" },
   "GitHub Actions": { Icon: SiGithubactions, color: "#2088FF" },
   Jenkins: { Icon: SiJenkins, color: "#D24939" },
   "CI/CD Pipelines": { Icon: Workflow, color: BLUE },
   GitOps: { Icon: GitFork, color: BLUE },
   "Blue-Green Deployment": { Icon: ArrowLeftRight, color: BLUE },
   Linux: { Icon: SiLinux, color: "#FCC624" },
   "Infrastructure as Code": { Icon: FileCode2, color: BLUE },
   "HCP Terraform": { Icon: SiTerraform, color: "#844FBA" },
   Atlantis: { Icon: GitPullRequest, color: BLUE },
   "terraform test": { Icon: FlaskConical, color: BLUE },
   PyTest: { Icon: SiPytest, color: "#0A9EDC" },
   Packer: { Icon: SiPacker, color: "#02A8EF" },
   "Policy-as-Code": { Icon: ShieldCheck, color: BLUE },
   Checkov: { Icon: ScanSearch, color: BLUE },
   DevSecOps: { Icon: Shield, color: BLUE },
   "Canary Deployments": { Icon: Bird, color: BLUE },
   "Cloud Migration": { Icon: CloudUpload, color: BLUE },

   // AI / ML
   TensorFlow: { Icon: SiTensorflow, color: "#FF6F00" },
   PyTorch: { Icon: SiPytorch, color: "#EE4C2C" },
   "Scikit-learn": { Icon: SiScikitlearn, color: "#F7931E" },
   "Pandas / NumPy": { Icon: SiPandas, color: "#9A8FDB" },
   "LSTM / Neural Networks": { Icon: Brain, color: BLUE },
   "OpenCV / Image Processing": { Icon: SiOpencv, color: "#5C3EE8" },
   "Deep Learning": { Icon: Network, color: BLUE },
   MLOps: { Icon: Workflow, color: BLUE },
   "LLM APIs": { Icon: Sparkles, color: BLUE },
   "RAG Pipelines": { Icon: Layers, color: BLUE },
   "Feast (Feature Store)": { Icon: Database, color: BLUE },
   LLMOps: { Icon: Bot, color: BLUE },
   "Prompt Engineering": { Icon: MessageSquareText, color: BLUE },
   "Apache Airflow": { Icon: SiApacheairflow, color: "#017CEE" },
   Prefect: { Icon: SiPrefect, color: "#FFFFFF" },
   Keras: { Icon: SiKeras, color: "#D00000" },
   Matplotlib: { Icon: ChartLine, color: BLUE },
   "SHAP / Fairlearn": { Icon: Scale, color: BLUE },
   Ollama: { Icon: SiOllama, color: "#FFFFFF" },

   // AI developer tools, then tools & platforms
   "Claude Code": { Icon: SiAnthropic, color: "#D97757" },
   Kiro: { Icon: Bot, color: BLUE },
   "Cursor AI": { Icon: MousePointer2, color: BLUE },
   "GitHub Copilot": { Icon: SiGithubcopilot, color: "#FFFFFF" },
   Git: { Icon: SiGit, color: "#F05032" },
   "VS Code": { Icon: TbBrandVscode, color: "#3EA8E5" },
   "Jupyter Notebook": { Icon: SiJupyter, color: "#F37626" },
   Postman: { Icon: SiPostman, color: "#FF6C37" },
   Figma: { Icon: SiFigma, color: "#F24E1E" },
   "Model Context Protocol (MCP)": { Icon: Plug, color: BLUE },
   "AI Agent Frameworks": { Icon: Bot, color: BLUE },
   "Anthropic SDK": { Icon: SiAnthropic, color: "#D97757" },
   "OpenAI API": { Icon: BrainCircuit, color: BLUE },
   SonarQube: { Icon: SiSonarqubeserver, color: "#4E9BCD" },
   Unity: { Icon: SiUnity, color: "#FFFFFF" },
   Vercel: { Icon: SiVercel, color: "#FFFFFF" },
   "Chrome Extensions": { Icon: SiGooglechrome, color: "#4285F4" },
   "Cloudflare Workers": { Icon: SiCloudflareworkers, color: "#F38020" },
   "Cloudflare R2": { Icon: SiCloudflare, color: "#F38020" },
   Render: { Icon: SiRender, color: "#FFFFFF" },
   "GitHub Pages": { Icon: SiGithubpages, color: "#FFFFFF" },
   pnpm: { Icon: SiPnpm, color: "#F69220" },
   esbuild: { Icon: SiEsbuild, color: "#FFCF00" },

   // CS fundamentals
   "Data Structures & Algorithms": { Icon: Binary, color: BLUE },
   "System Design": { Icon: Waypoints, color: BLUE },
   "Object-Oriented Programming": { Icon: Boxes, color: BLUE },
   "Computer Networks": { Icon: Network, color: BLUE },
   "Operating Systems": { Icon: Cpu, color: BLUE },
   "Software Engineering": { Icon: Wrench, color: BLUE },
   "Database Management Systems": { Icon: Database, color: BLUE },

   // Soft skills
   Leadership: { Icon: Crown, color: BLUE },
   "Problem Solving": { Icon: Puzzle, color: BLUE },
   Communication: { Icon: MessageCircle, color: BLUE },
   Teamwork: { Icon: Users, color: BLUE },
   "Critical Thinking": { Icon: Lightbulb, color: BLUE },
   Adaptability: { Icon: Shuffle, color: BLUE },

   // Areas of interest
   "Forward Deployed Engineering": { Icon: Rocket, color: BLUE },
   "Full-Stack Development": { Icon: Layers, color: BLUE },
   "AI/ML Engineering": { Icon: Brain, color: BLUE },
   "DevOps & Cloud": { Icon: Cloud, color: BLUE },
   "Open Source": { Icon: GitFork, color: BLUE },
   "AI Agents & MCP": { Icon: Bot, color: BLUE },
   "Game Development": { Icon: Gamepad2, color: BLUE },
};

const AWS_ICON: SkillIcon = { Icon: FaAws, color: AWS_ORANGE };

/*
 * The AWS category lists services by their short names ("EC2", "Config"), so
 * membership comes from the data rather than a name prefix. Simple Icons no
 * longer ships per-service AWS marks; every service takes the AWS glyph.
 */
const AWS_SERVICES = new Set(getSkills().aws);

/** AWS services and any "AWS ..." name (the avatar's bare "AWS") take the AWS glyph. */
export const getSkillIcon = (name: string): SkillIcon | undefined =>
   SKILL_ICONS[name] ??
   (AWS_SERVICES.has(name) || name.startsWith("AWS") ? AWS_ICON : undefined);
