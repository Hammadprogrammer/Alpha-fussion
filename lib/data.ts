import {
  Activity,
  Award,
  Bell,
  Brain,
  Captions,
  Clapperboard,
  CreditCard,
  Film,
  Gem,
  Images,
  Layers,
  Megaphone,
  MonitorPlay,
  Package,
  Printer,
  Scissors,
  Share2,
  SunMedium,
  WandSparkles,
  Database,
  GitBranch,
  HardDrive,
  MessageSquareText,
  Plug,
  Puzzle,
  RefreshCw,
  Search,
  Store,
  Wallet,
  WifiOff,
  Workflow,
  Wrench,
  BadgeCheck,
  Bot,
  Briefcase,
  Bug,
  ChartColumn,
  Cloud,
  CodeXml,
  Gauge,
  Globe,
  Handshake,
  Headphones,
  LayoutDashboard,
  Lightbulb,
  MessagesSquare,
  MonitorSmartphone,
  Palette,
  PenTool,
  Rocket,
  Server,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";

export const site = {
  name: "Alpha Fusion",
  tagline: "Innovating Today, Building Tomorrow",
  email: "info@alphafusionltd.com",
  phone: "+44 7367 066235",
  address: "State Life Building, Lahore, Pakistan",
  city: "Lahore, Pakistan",
};

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

/** A heading split into its plain part and the highlighted (serif) tail. */
export type SplitTitle = [string, string];

export type Service = {
  slug: string;
  title: string;
  short: string;
  duration: string;
  description: string;
  icon: LucideIcon;
  image: string;
  heroImage?: string;
  heroTitle?: SplitTitle;
  heroText?: string;
  heroAspect?: string;
  aboutImage?: string;
  tint: string;
  highlights: string[];
  features: { icon: LucideIcon; title: string; text: string }[];
  techs: string[];
  facts?: [string, string][];
  whatEyebrow?: string;
  whatTitle?: SplitTitle;
  featuresTitle?: SplitTitle;
  featuresDescription?: string;
  processEyebrow?: string;
  processTitle?: SplitTitle;
  processDescription?: string;
  steps?: { title: string; text: string }[];
  relatedEyebrow?: string;
  relatedTitle?: SplitTitle;
  relatedDescription?: string;
  cta?: SplitTitle;
  meta?: { title: string; description: string };
};

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    short: "Quick, scalable, search-friendly websites on Next.js, React and more.",
    duration: "2–6 weeks",
    description:
      "We build websites that match your business needs and make it easier to reach your customers. From business websites and landing pages to online stores and custom web applications, we focus on clean design, smooth performance, and easy website management.",
    icon: CodeXml,
    image: "/alphafusion/Gemini_Generated_Image_84749052f51db895.jpeg",
    heroImage: "/alphafusion/Gemini_Generated_Image_84749052f51db895.jpeg",
    aboutImage: "/alphafusion/Gemini_Generated_Image_c094ec7b4c624645.jpeg",
    heroTitle: ["Web Development for", "Growing Businesses"],
    heroText:
      "We create professional websites that help businesses build their online presence, connect with customers, and achieve real results. From business websites to advanced web applications, our solutions are designed around your goals.",
    tint: "bg-brand-100 text-brand-600",
    highlights: ["Custom Design & Mobile-Friendly Layouts", "Fast Loading & Secure Development", "Easy Management & Future Growth"],
    features: [
      { icon: Zap, title: "High-Speed Performance", text: "Optimized for speed and performance." },
      { icon: TrendingUp, title: "SEO-Friendly Structure", text: "Get higher rankings on search engines." },
      { icon: ShieldCheck, title: "Strong Website Security", text: "Your data and business are always protected." },
      { icon: MonitorSmartphone, title: "Mobile-Friendly Design", text: "Looks perfect on all devices." },
      { icon: Puzzle, title: "Custom Functionality", text: "Features built around how your business works." },
      { icon: LayoutDashboard, title: "Easy Content Management", text: "Update your content without any coding." },
      { icon: ChartColumn, title: "Performance Tracking", text: "Track visitors and conversions in real time." },
      { icon: Wrench, title: "Maintenance & Updates", text: "Maintenance and updates after launch." },
    ],
    techs: ["React", "Next.js", "JavaScript", "TypeScript", "Node.js", ".NET", "WordPress", "Tailwind CSS"],
    facts: [
      ["Engagement", "Flexible project packages"],
      ["Project Start", "Quick project onboarding"],
      ["Communication", "Regular progress updates"],
      ["Ownership", "Complete project ownership"],
    ],
    whatTitle: ["Everything You Need for a", "Better Website."],
    featuresTitle: ["Everything Your Website Needs to", "Perform Better."],
    featuresDescription: "We focus on the features that make your website useful, reliable, and ready for business growth.",
    processEyebrow: "Our development process",
    processTitle: ["From First Idea to a", "Live Website."],
    processDescription: "We follow a clear development process to understand your requirements, build the right solution, and deliver a website that meets your expectations.",
    steps: [
      { title: "Discussion", text: "We learn about your business, target audience, website goals, and required features." },
      { title: "Planning & Design", text: "We prepare the website structure, page layouts, and design direction based on your requirements." },
      { title: "Development & Testing", text: "Our developers build the website, add required functionality, and test everything across different devices." },
      { title: "Launch & Support", text: "We make your website live, check its performance, and provide support for future improvements." },
    ],
    relatedEyebrow: "Explore more services",
    relatedTitle: ["More Digital Solutions for", "Your Business."],
    relatedDescription: "Explore our other development and creative services to find everything you need to build and improve your digital presence.",
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    short: "iOS and Android apps people keep coming back to.",
    duration: "2–4 months",
    description:
      "Templates give you an app that looks like everyone else's. We'd rather build around your customers and the thing they came to do. React Native and Flutter let us ship to both stores from one codebase, with secure sign-in, live data, push notifications and payments wired in. Store submission, review responses and post-launch fixes are handled on our side.",
    icon: Smartphone,
    image: "/alphafusion/Gemini_Generated_Image_a041f7aff3e804e8.jpeg",
    heroImage: "/alphafusion/Gemini_Generated_Image_a041f7aff3e804e8.jpeg",
    heroAspect: "aspect-[16/9]",
    aboutImage: "/alphafusion/Gemini_Generated_Image_192cea835c17b77d.jpeg",
    heroTitle: ["Mobile App Development for", "iOS and Android"],
    heroText:
      "An app earns its place on someone's home screen or it gets deleted in a week. We build the kind people keep: fast on older handsets, clear enough to use without a tutorial, and still working when the signal drops on the train. One codebase, both stores, your business sitting in your customers' pockets.",
    tint: "bg-indigo-100 text-indigo-600",
    highlights: ["iOS & Android from one codebase", "Smooth native-like performance", "Push notifications & offline support"],
    features: [
      { icon: Zap, title: "Native Speed", text: "A steady 60fps, including on phones people bought four years ago." },
      { icon: Palette, title: "Beautiful UI", text: "Interfaces that make sense before anyone reads an instruction." },
      { icon: ShieldCheck, title: "Secure Data", text: "Encrypted storage and protected APIs behind every screen." },
      { icon: Cloud, title: "Cloud Synced", text: "Change something on one device, see it on the rest." },
      { icon: Bell, title: "Push Notifications", text: "Timely alerts that bring users back without annoying them." },
      { icon: WifiOff, title: "Offline Support", text: "Keeps working on the Underground, in lifts, and in dead zones." },
      { icon: CreditCard, title: "In-App Payments", text: "Checkout and subscriptions handled securely inside the app." },
      { icon: Store, title: "Store Publishing", text: "We handle App Store and Google Play submission end to end." },
    ],
    techs: ["React Native", "Flutter", "TypeScript", "Firebase", "Node.js", "REST APIs"],
    whatTitle: ["What We Build", "for You"],
    featuresTitle: ["Built to Survive", "Real Use"],
    processTitle: ["From First Call to", "Live on the Stores"],
    steps: [
      { title: "Discuss", text: "Walk us through the goal and the must-haves." },
      { title: "Plan & Design", text: "Receive a scoped plan with costs attached." },
      { title: "Build & Test", text: "Your app takes shape and gets tested on real devices." },
      { title: "Launch", text: "We submit to both stores and support you after release." },
    ],
    relatedTitle: ["What Else We Can Take", "Off Your Plate"],
    cta: ["Let's get your app into", "your customers' hands."],
    meta: {
      title: "Mobile App Development | iOS & Android Apps",
      description: "Custom iOS and Android app development with React Native and Flutter. Offline support, push notifications, in-app payments and full store publishing handled for you.",
    },
  },
  {
    slug: "backend-development",
    title: "Backend Development",
    short: "Dependable systems on .NET, Node.js and more.",
    duration: "4–10 weeks",
    description:
      "Every company runs on information, and the backend decides how safely and how quickly that information moves. With .NET, Node.js, Python, PostgreSQL and MongoDB we develop custom APIs, admin dashboards and third-party integrations, written cleanly, locked down properly, and built so capacity can be added later without a rebuild.",
    icon: Server,
    image: "/alphafusion/Gemini_Generated_Image_aa14a190759af21e.jpeg",
    heroImage: "/alphafusion/Gemini_Generated_Image_aa14a190759af21e.jpeg",
    heroAspect: "aspect-[16/9]",
    aboutImage: "/alphafusion/Gemini_Generated_Image_aa14a190759af21e.jpeg",
    heroTitle: ["Backend Development Services for", "Fast, Secure Systems"],
    heroText:
      "The part nobody sees is the part that decides whether your product stays up. We build the APIs, databases and server logic behind your websites, apps and daily operations. Working in .NET, Node.js and Python, we deliver REST and GraphQL endpoints, well-modelled databases and microservices that keep responding when traffic climbs into the thousands.",
    tint: "bg-emerald-100 text-emerald-600",
    highlights: ["RESTful & GraphQL APIs", "Optimized database architecture", "Microservices ready"],
    features: [
      { icon: Gauge, title: "High Throughput", text: "Millions of requests served without the queue backing up." },
      { icon: ShieldCheck, title: "Secure by Design", text: "Authentication, encryption and hardening applied from the first commit." },
      { icon: Server, title: "Scalable", text: "Capacity you can add as your user numbers climb." },
      { icon: BadgeCheck, title: "Well Tested", text: "Automated test coverage so releases don't break what already worked." },
      { icon: Database, title: "Optimized Databases", text: "Sensible data models and queries that return quickly under load." },
      { icon: Plug, title: "API Integrations", text: "Payments, CRMs and third-party tools wired in and kept stable." },
      { icon: LayoutDashboard, title: "Admin Panels", text: "A control room for your data, simple enough for non-technical staff." },
      { icon: Activity, title: "24/7 Monitoring", text: "Uptime alerts and performance tracking, so we spot problems before your users do." },
    ],
    techs: [".NET", "Node.js", "C#", "Python", "SQL Server", "PostgreSQL", "MongoDB"],
    whatTitle: ["Where Your Data", "Actually Lives"],
    featuresTitle: ["Why Clients Choose Our", "Backend Development"],
    steps: [
      { title: "Discuss", text: "Walk us through the goal and the must-haves." },
      { title: "Plan & Design", text: "Receive a scoped plan with costs attached." },
      { title: "Develop & Test", text: "Your system takes shape and gets stress-tested." },
      { title: "Launch", text: "We deploy, monitor, and help you scale from there." },
    ],
    cta: ["Let's build your backend", "properly."],
    meta: {
      title: "Backend Development Services | .NET, Node.js & Python",
      description: "Custom backend development with .NET, Node.js and Python. Secure REST and GraphQL APIs, optimised databases and microservices built to handle real traffic.",
    },
  },
  {
    slug: "wordpress-solutions",
    title: "WordPress Solutions",
    short: "Tailored WordPress builds, themes and plugins.",
    duration: "2–5 weeks",
    description:
      "A marketplace theme is designed to suit forty thousand different companies, which is a polite way of saying it suits none of them. Yours gets written around your content and nothing else. Custom plugins show up only where your business genuinely does something unusual. And once you're live, we stay on updates, backups and security, because the fastest site in the world still breaks if nobody's watching it.",
    icon: Globe,
    image: "/alphafusion/Gemini_Generated_Image_840d01de0a8c615e.jpeg",
    heroImage: "/alphafusion/Gemini_Generated_Image_840d01de0a8c615e.jpeg",
    heroAspect: "aspect-[16/9]",
    aboutImage: "/alphafusion/Gemini_Generated_Image_840d01de0a8c615e.jpeg",
    heroTitle: ["WordPress, Without the", "Plugin Graveyard"],
    heroText:
      "Every slow WordPress site has the same origin story. A theme bought in a hurry, a plugin added for one feature, then another, then eleven more, until the homepage takes six seconds to load and nobody remembers what half of them do. We build the other kind: a theme written for your brand, a handful of plugins chosen on purpose, and a dashboard where changing your opening hours takes a minute, not a support ticket.",
    tint: "bg-sky-100 text-sky-600",
    highlights: ["Custom themes & plugins", "WooCommerce stores", "Easy content management"],
    features: [
      { icon: Palette, title: "Custom Themes", text: "A design nobody else on the internet is using." },
      { icon: Zap, title: "Fast Loading", text: "Pages that open before anyone thinks about leaving." },
      { icon: ShieldCheck, title: "Hardened Security", text: "Closed doors on the attacks WordPress sites get daily." },
      { icon: TrendingUp, title: "SEO Ready", text: "Structure Google can read without guessing." },
      { icon: ShoppingCart, title: "WooCommerce Stores", text: "Checkouts that don't lose the sale at the last step." },
      { icon: Puzzle, title: "Custom Plugins", text: "Built for the one thing your business does differently." },
      { icon: MonitorSmartphone, title: "Fully Responsive", text: "Looks right on the phone, the tablet and the 27-inch monitor." },
      { icon: Wrench, title: "Care & Maintenance", text: "Updates, backups and checks, handled before you notice." },
    ],
    techs: ["WordPress", "PHP", "WooCommerce", "Elementor", "MySQL"],
    whatTitle: ["Built for Your Business,", "Not a Marketplace"],
    featuresTitle: ["Eight Things You'll Notice", "Within a Week"],
    processTitle: ["Four Steps,", "No Mystery"],
    steps: [
      { title: "Discuss", text: "Tell us what the site has to do for the business." },
      { title: "Plan & Design", text: "Get the scope, the look and the number, all in writing." },
      { title: "Build & Test", text: "Watch it come together, device by device." },
      { title: "Launch", text: "We publish, we watch it, and we keep it healthy." },
    ],
    relatedTitle: ["While You're", "Here"],
    cta: ["Let's give your WordPress site", "a reason to be fast."],
    meta: {
      title: "WordPress Development | Custom Themes & WooCommerce",
      description: "Custom WordPress websites, themes, plugins and WooCommerce stores. Fast, secure and easy to manage, with updates, backups and maintenance handled after launch.",
    },
  },
  {
    slug: "ai-integrations",
    title: "AI & Integrations",
    short: "Practical AI features connected to the tools you already run.",
    duration: "3–8 weeks",
    description:
      "Think about the work your team repeats every day: copying data between systems, answering the same enquiry, digging through folders for one file. That's where AI earns its keep. We pair OpenAI and Gemini with modern frameworks to build dashboards that surface what matters and workflows that run on their own in the background.",
    icon: Bot,
    image: "/alphafusion/Gemini_Generated_Image_9c4061592e34cac9.jpeg",
    heroImage: "/alphafusion/Gemini_Generated_Image_9c4061592e34cac9.jpeg",
    heroAspect: "aspect-[16/9]",
    aboutImage: "/alphafusion/Gemini_Generated_Image_af5b2abbe7e6440a.jpeg",
    heroTitle: ["AI Integration Services That", "Solve Real Business Problems"],
    heroText:
      "Most AI projects fail because nobody asked what problem they were solving. We start there instead. Whether it's a chatbot handling the same forty questions your support team answers every week, or an assistant that pulls answers out of your own documents, we connect ChatGPT, Gemini and DeepSeek into your website or app and build around a job you actually need doing.",
    tint: "bg-violet-100 text-violet-600",
    highlights: ["AI Integrations (OpenAI, Gemini)", "Custom Features & Logic", "Automation & Workflows", "Scalable & Secure Code"],
    features: [
      { icon: Sparkles, title: "Smart Features", text: "AI that follows what your users mean, not just what they typed." },
      { icon: Zap, title: "Automation", text: "The repetitive jobs nobody enjoys, handled quietly in the background." },
      { icon: ShieldCheck, title: "Private & Safe", text: "Your data stays yours, with sensible limits on what the model can see." },
      { icon: TrendingUp, title: "Measurable ROI", text: "Every feature tracked, so you know what it saved you." },
      { icon: MessageSquareText, title: "AI Chatbots", text: "Round-the-clock assistants that answer customers properly." },
      { icon: Search, title: "Smart Search", text: "Ask a question in plain English, get the right document back." },
      { icon: Workflow, title: "Workflow Integration", text: "AI slotted into the tools your team already opens every morning." },
      { icon: Brain, title: "Custom AI Models", text: "Trained on your own business data, not someone else's." },
    ],
    techs: ["OpenAI", "Gemini", "DeepSeek", "Python", "Node.js", "Next.js", "React", ".NET", "LangChain"],
    whatEyebrow: "The full picture",
    whatTitle: ["What You", "Get"],
    featuresTitle: ["Why Clients Choose Our", "AI & Integrations"],
    steps: [
      { title: "Discuss", text: "Walk us through the goal and the must-haves." },
      { title: "Plan & Design", text: "Receive a scoped plan with costs attached." },
      { title: "Develop & Test", text: "Your solution takes shape and gets properly tested." },
      { title: "Launch", text: "We go live, watch how it performs, and tune it from there." },
    ],
    cta: ["Let's put AI to work in", "your business."],
    meta: {
      title: "AI Integration Services | Chatbots & Automation",
      description: "AI integration with OpenAI, Gemini and DeepSeek. Custom chatbots, smart search and automated workflows built into your website or app, with measurable results.",
    },
  },
  {
    slug: "cloud-deployment",
    title: "Cloud & Deployment",
    short: "Deploy and scale your projects with Vercel, AWS & Cloudflare.",
    duration: "1–3 weeks",
    description:
      "Deployment should be boring. We set up CI/CD pipelines, Docker containers and scalable hosting across Vercel, AWS and Cloudflare, then wire in SSL, automated backups and round-the-clock monitoring. Releases go out without downtime, failures get caught before your users notice, and you stop paying for capacity nobody is using.",
    icon: Cloud,
    image: "/alphafusion/Gemini_Generated_Image_2a7fa970a666621a.jpeg",
    heroImage: "/alphafusion/Gemini_Generated_Image_2a7fa970a666621a.jpeg",
    heroAspect: "aspect-[16/9]",
    aboutImage: "/alphafusion/Gemini_Generated_Image_2a7fa970a666621a.jpeg",
    heroTitle: ["Cloud Deployment That Keeps You", "Online While You Sleep"],
    heroText:
      "Your application is only as dependable as the infrastructure underneath it. We handle cloud deployment on Vercel, AWS and Cloudflare, with automated CI/CD pipelines that push updates in minutes instead of evenings, auto-scaling that absorbs a traffic spike without anyone being paged, and monthly bills that stay where you budgeted them.",
    tint: "bg-teal-100 text-teal-600",
    highlights: ["Automated CI/CD pipelines", "99.9% uptime monitoring", "Cost-optimized infrastructure"],
    features: [
      { icon: Rocket, title: "Fast Deploys", text: "Updates live in minutes, not scheduled for a quiet Sunday." },
      { icon: Gauge, title: "Monitoring", text: "Real-time metrics and alerts the moment something slips." },
      { icon: ShieldCheck, title: "Secure Infra", text: "Firewalls, SSL and backups configured as standard." },
      { icon: Cloud, title: "Auto Scaling", text: "Traffic spikes absorbed automatically, no manual intervention." },
      { icon: GitBranch, title: "CI/CD Pipelines", text: "Automated testing and deployment on every push." },
      { icon: HardDrive, title: "Backups & Recovery", text: "Your data copied, versioned and restorable on demand." },
      { icon: Wallet, title: "Cost Optimized", text: "Resources right-sized, so you pay for what you genuinely use." },
      { icon: RefreshCw, title: "Zero Downtime", text: "Releases that roll out without interrupting a single session." },
    ],
    techs: ["Vercel", "AWS", "Cloudflare", "Docker", "GitHub Actions"],
    whatTitle: ["We Build the Infrastructure,", "Then We Run It for You"],
    featuresTitle: ["Eight Reasons Your Ops Team", "Will Sleep Better"],
    processTitle: ["From Your Current Setup to a", "Cloud That Behaves"],
    steps: [
      { title: "Discuss", text: "Walk us through your stack, your traffic and your pain points." },
      { title: "Plan & Design", text: "Receive an architecture plan with costs attached." },
      { title: "Build & Test", text: "Pipelines configured, infrastructure provisioned, failover tested." },
      { title: "Launch", text: "We migrate, monitor, and keep optimising once you're live." },
    ],
    relatedTitle: ["The Rest of What We Do,", "While You're Here"],
    cta: ["Let's get your infrastructure", "running properly."],
    meta: {
      title: "Cloud Deployment & DevOps Services | AWS, Vercel",
      description: "Cloud deployment and DevOps on AWS, Vercel and Cloudflare. CI/CD pipelines, auto-scaling, 24/7 monitoring and zero-downtime releases, with costs kept under control.",
    },
  },
  {
    slug: "video-editing",
    title: "Video Editing",
    short: "Professional video editing for ads, reels, YouTube and brand stories.",
    duration: "2–7 days",
    description:
      "Footage sitting on a hard drive does nothing for you. We take what you've shot and shape it into promos, short-form reels, YouTube episodes and corporate films, with the cuts tightened, the colour matched, graphics animated, audio cleaned up and captions burned in. Every file comes back sized correctly for the platform it's going to.",
    icon: Clapperboard,
    image: "/alphafusion/Gemini_Generated_Image_9383aaf5fc4639cf.jpeg",
    heroImage: "/alphafusion/Gemini_Generated_Image_9383aaf5fc4639cf.jpeg",
    heroAspect: "aspect-[16/9]",
    aboutImage: "/alphafusion/Gemini_Generated_Image_9383aaf5fc4639cf.jpeg",
    heroTitle: ["Video Editing Services for Brands That", "Need to Be Watched"],
    heroText:
      "You have about two seconds before someone keeps scrolling. Our editors cut footage so those two seconds land, then hold attention for the rest. Reels, YouTube uploads, paid ads, company films: each one gets proper pacing, clean transitions, motion graphics and colour work that looks like your brand rather than a stock template.",
    tint: "bg-rose-100 text-rose-600",
    highlights: ["Reels, Ads & YouTube Videos", "Color Grading & Motion Graphics", "Fast Turnaround & Revisions"],
    features: [
      { icon: Scissors, title: "Pro Editing", text: "Tight cuts and a story that keeps moving." },
      { icon: SunMedium, title: "Color Grading", text: "A cinematic look tuned to your brand's palette." },
      { icon: WandSparkles, title: "Motion Graphics", text: "Animated titles, logo stings and effects that feel designed." },
      { icon: Headphones, title: "Sound Design", text: "Music, voice-over and audio cleaned until it sounds deliberate." },
      { icon: Captions, title: "Subtitles", text: "Accurate captions, because most people watch on mute." },
      { icon: Film, title: "Short-Form Reels", text: "TikTok and Instagram edits built to stop the scroll." },
      { icon: MonitorPlay, title: "YouTube Ready", text: "Thumbnails, intros and exports tuned for the platform." },
      { icon: Share2, title: "Every Platform", text: "Delivered in the right aspect ratio for each channel." },
    ],
    techs: ["Premiere Pro", "After Effects", "DaVinci Resolve", "Final Cut Pro", "CapCut"],
    whatEyebrow: "The full picture",
    whatTitle: ["What You", "Get"],
    featuresTitle: ["Why Clients Choose Our", "Video Editing"],
    steps: [
      { title: "Discuss", text: "Walk us through the goal and the must-haves." },
      { title: "Plan & Design", text: "Receive a scoped plan with costs attached." },
      { title: "Edit & Review", text: "We cut the first version and refine it with your notes." },
      { title: "Deliver", text: "Final files, every format you need, ready to publish." },
    ],
    cta: ["Let's turn your footage into", "something people finish."],
    meta: {
      title: "Video Editing Services | Reels, Ads & YouTube Content",
      description: "Professional video editing for reels, YouTube, ads and corporate films. Colour grading, motion graphics, sound design and captions, delivered for every platform.",
    },
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    short: "Logos, branding, social media posts and print designs that stand out.",
    duration: "3–10 days",
    description:
      "Strong businesses are rarely forgettable ones. We design logos, full identity systems, social posts, banners, brochures and packaging, all tuned to your style and the people you're trying to reach. Every file comes back twice: print-ready for the printer, web-ready for the screen, so nothing has to be recreated later.",
    icon: PenTool,
    image: "/alphafusion/Gemini_Generated_Image_34106b4e6159bdbe.jpeg",
    heroImage: "/alphafusion/Gemini_Generated_Image_34106b4e6159bdbe.jpeg",
    heroAspect: "aspect-[16/9]",
    aboutImage: "/alphafusion/Gemini_Generated_Image_34106b4e6159bdbe.jpeg",
    heroTitle: ["Graphic Design That Makes Your Brand", "Worth Remembering"],
    heroText:
      "People decide how they feel about a business before they read a word of it. Our designers build the things that decision rests on: a logo that holds up at any size, a brand identity your team can actually apply, social graphics that stop a thumb mid-scroll, and marketing material that looks like it came from a company worth paying.",
    tint: "bg-amber-100 text-amber-600",
    highlights: ["Logo & Brand Identity", "Social Media & Marketing Designs", "Print & Packaging Ready Files"],
    features: [
      { icon: Gem, title: "Logo Design", text: "A mark that works on a billboard and a favicon alike." },
      { icon: Palette, title: "Brand Identity", text: "Colours, fonts and rules your whole team can follow." },
      { icon: Images, title: "Social Media Posts", text: "Posts and stories built to stop the scroll." },
      { icon: Megaphone, title: "Marketing Materials", text: "Banners, flyers and ad creative that earn the click." },
      { icon: Printer, title: "Print Design", text: "Brochures, cards and files your printer won't query." },
      { icon: Package, title: "Packaging", text: "Design that does the selling from the shelf." },
      { icon: Layers, title: "UI Graphics", text: "Icons and visuals made for screens, at every density." },
      { icon: RefreshCw, title: "Unlimited Revisions", text: "We keep refining until you're genuinely happy with it." },
    ],
    techs: ["Photoshop", "Illustrator", "Figma", "Canva", "InDesign"],
    whatTitle: ["Everything Your Brand Needs to", "Look the Part"],
    featuresTitle: ["What Is The Reason", "We Are Best?"],
    processTitle: ["How a Design", "Project Runs"],
    steps: [
      { title: "Discuss", text: "Tell us about your brand, your audience and your taste." },
      { title: "Plan & Design", text: "Get a direction, a scope and a number, all in writing." },
      { title: "Design & Refine", text: "First concepts, then revisions until it's right." },
      { title: "Deliver", text: "Final artwork in every format you'll need." },
    ],
    relatedTitle: ["The Rest of What We Do,", "While You're Here"],
    cta: ["Let's make your brand look like it", "means business."],
    meta: {
      title: "Graphic Design Services | Logos & Brand Identity",
      description: "Logo design, brand identity, social media graphics, print and packaging design. Print-ready and web-ready files delivered for every use, with unlimited revisions.",
    },
  },
];

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: services.map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
  },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Approach", href: "/approach" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const stats = [
  { icon: Users, value: 50, suffix: "+", label: "Happy Clients" },
  { icon: Briefcase, value: 100, suffix: "+", label: "Projects Delivered" },
  { icon: Star, value: 99, suffix: "%", label: "Client Satisfaction" },
  { icon: Headphones, value: 24, suffix: "/7", label: "Support" },
];

export const processSteps = [
  { icon: MessagesSquare, title: "Discuss", text: "Share your ideas and requirements." },
  { icon: PenTool, title: "Plan & Design", text: "Get a tailored solution and quote." },
  { icon: CodeXml, title: "Develop & Test", text: "We build your project to proven standards." },
  { icon: Rocket, title: "Launch", text: "Go live and grow your business." },
];

export const approachSteps = [
  {
    icon: MessagesSquare,
    title: "Understand",
    text: "Goals, users, constraints.",
    detail: "We start by listening. A structured discovery call maps your goals, your audience, the systems already in place and the constraints that genuinely matter, so every decision that follows is grounded in your reality rather than our assumptions.",
    deliverables: ["Discovery workshop", "Requirements brief", "Success metrics", "Risk register"],
  },
  {
    icon: Lightbulb,
    title: "Plan",
    text: "Scope, roadmap, estimate.",
    detail: "Everything agreed in discovery becomes a written plan: what's being built, in what order, by when, and for how much. You approve the scope before a single hour is billed, and the estimate doesn't move unless you ask it to.",
    deliverables: ["Project scope", "Delivery roadmap", "Fixed estimate", "Milestone schedule"],
  },
  {
    icon: Palette,
    title: "Design",
    text: "Flows, wireframes, UI.",
    detail: "We map the journey first, then dress it. Wireframes settle structure and navigation while changes are still cheap, and the visual design follows once the flow is right. You see and approve it before development begins.",
    deliverables: ["User flows", "Wireframes", "UI designs", "Design review"],
  },
  {
    icon: CodeXml,
    title: "Develop",
    text: "Clean, scalable code.",
    detail: "Your project is built in weekly cycles with working demos at the end of each one, so you watch it take shape instead of waiting for a reveal. The code is documented and structured for whoever maintains it next, including us.",
    deliverables: ["Weekly demos", "Staging environment", "Documented code", "Repository access"],
  },
  {
    icon: Bug,
    title: "Test",
    text: "Performance, security, QA.",
    detail: "Before anything goes live it gets properly examined: load times measured, security checked, functionality tested across real devices and browsers. Problems are far cheaper to fix on staging than in front of your customers.",
    deliverables: ["QA testing", "Performance audit", "Security review", "Cross-device checks"],
  },
  {
    icon: Rocket,
    title: "Launch",
    text: "Go live, then grow.",
    detail: "We deploy, watch closely through the first days, and hand over everything you need to run it. Then we stay reachable, with support and a roadmap for whatever comes next.",
    deliverables: ["Zero-downtime deploy", "Monitoring & alerts", "Handover & training", "Support plan"],
  },
];

export const whyUs = [
  { icon: Rocket, title: "On-Time Delivery", text: "Clear project timelines, organized workflows, and timely delivery without compromising quality." },
  { icon: ShieldCheck, title: "Reliable & Secure", text: "Scalable, secure, and high-quality solutions built with modern technologies and best practices." },
  { icon: Headphones, title: "Dedicated Support", text: "Our team stays connected throughout your project and provides ongoing support when you need it." },
  { icon: Star, title: "Transparent Pricing", text: "Flexible and competitive pricing with clear project estimates and no hidden charges." },
];

export const values = [
  { icon: Rocket, title: "Innovation", text: "Always testing what's new, adopting what actually helps." },
  { icon: Award, title: "Quality", text: "Excellence as the baseline, not the upsell." },
  { icon: Users, title: "Collaboration", text: "Your growth and ours, pulling in the same direction." },
  { icon: Handshake, title: "Integrity", text: "Trust built through honesty, including when the news isn't good." },
];

export const approachPoints = [
  "Client-Centric Approach",
  "High Quality Standards",
  "Agile Development",
  "On-Time Delivery",
  "Transparent Communication",
  "Long-Term Support",
];

export const techIcons: Record<string, string> = {
  React: "/tech/react.svg",
  "React Native": "/tech/react.svg",
  "Next.js": "/tech/nextjs.svg",
  JavaScript: "/tech/javascript.svg",
  TypeScript: "/tech/typescript.svg",
  "Node.js": "/tech/nodejs.svg",
  ".NET": "/tech/dotnet.svg",
  Python: "/tech/python.svg",
  "C#": "/tech/csharp.svg",
  Firebase: "/tech/firebase.svg",
  WordPress: "/tech/wordpress.svg",
  "Tailwind CSS": "/tech/tailwindcss.svg",
  Flutter: "/tech/flutter.svg",
  PHP: "/tech/php.svg",
  WooCommerce: "/tech/woocommerce.svg",
  MySQL: "/tech/mysql.svg",
  PostgreSQL: "/tech/postgresql.svg",
  MongoDB: "/tech/mongodb.svg",
  "SQL Server": "/tech/sqlserver.svg",
  Docker: "/tech/docker.svg",
  AWS: "/tech/aws.svg",
  Vercel: "/tech/vercel.svg",
  Cloudflare: "/tech/cloudflare.svg",
  "GitHub Actions": "/tech/githubactions.svg",
  Elementor: "/tech/elementor.svg",
  Gemini: "/tech/googlegemini.svg",
  DeepSeek: "/tech/deepseek.svg",
  LangChain: "/tech/langchain.svg",
  "Premiere Pro": "/tech/premierepro.svg",
  "After Effects": "/tech/aftereffects.svg",
  "DaVinci Resolve": "/tech/davinciresolve.svg",
  Photoshop: "/tech/photoshop.svg",
  Illustrator: "/tech/illustrator.svg",
  Figma: "/tech/figma.svg",
  Canva: "/tech/canva.svg",
};

export const techs = ["React", "Next.js", "JavaScript", "TypeScript", "Node.js", ".NET", "Python", "C#", "Firebase", "WordPress", "Tailwind CSS"].map(
  (name) => ({ name, icon: techIcons[name] }),
);

export const allTechs = [...new Set(services.flatMap((s) => s.techs))].filter((t) => techIcons[t]).sort((a, b) =>
  a.replace(/^\W+/, "").localeCompare(b.replace(/^\W+/, ""), "en", { sensitivity: "base" }),
);

export const faqs = [
  { q: "How long does it take to complete a project?", a: "Most websites take 2–6 weeks, while larger web or mobile applications usually take 2–4 months. We share a clear timeline after our first discussion." },
  { q: "Do you offer ongoing support?", a: "Yes. We offer maintenance and support plans that include updates, monitoring, backups and new feature development." },
  { q: "Can you work with international clients?", a: "Absolutely. We work with clients worldwide and adapt to your time zone for meetings and communication." },
  { q: "What does a project cost?", a: "Pricing depends on scope and complexity. After understanding your needs we provide a detailed, transparent quote with no hidden fees." },
];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  body: { heading: string; text: string }[];
  takeaways: string[];
};

export const posts: Post[] = [
  {
    slug: "nextjs-whats-new",
    title: "Next.js 16: What's New and Why Your Business Should Upgrade",
    excerpt: "A practical overview of the latest Next.js release and how its performance, caching and developer experience improvements translate into faster, more reliable websites.",
    category: "Web Development",
    date: "Nov 25, 2026",
    readTime: "6 min read",
    image: "/alphafusion/NEXT.jpg",
    body: [
      { heading: "A Faster Foundation", text: "Next.js 16 makes Turbopack the default bundler, delivering significantly faster local builds and near-instant refreshes during development. For businesses, this means shorter development cycles and quicker delivery of new features." },
      { heading: "Smarter Caching with Cache Components", text: "The new caching model gives developers precise control over which parts of a page are static and which are dynamic. Pages can be served instantly from cache while still displaying personalised or real-time content where it matters." },
      { heading: "Instant Navigation", text: "Improved prefetching and partial rendering make transitions between pages feel immediate. Visitors stay engaged longer, and search engines reward the improved Core Web Vitals with better rankings." },
      { heading: "Should You Upgrade?", text: "For most projects, the upgrade is straightforward thanks to official codemods. We recommend auditing your dependencies, testing in a staging environment and rolling out gradually to ensure a smooth transition with zero downtime." },
    ],
    takeaways: ["Turbopack is now the default for faster builds", "Cache Components offer fine-grained performance control", "Better Core Web Vitals improve SEO", "Official codemods simplify migration"],
  },
  {
    slug: "integrate-ai-in-your-app",
    title: "How to Integrate AI into Your Website or Mobile App",
    excerpt: "From intelligent chatbots to smart search and workflow automation, learn how to add AI capabilities that deliver measurable value to your customers and your team.",
    category: "AI & Technology",
    date: "Nov 22, 2026",
    readTime: "7 min read",
    image: "/alphafusion/Gemini_Generated_Image_9c4061592e34cac9.jpeg",
    body: [
      { heading: "Start with a Clear Business Goal", text: "Successful AI projects begin with a specific problem, not a technology. Identify a repetitive task, a common customer question or a slow internal process, and measure how much time or cost it currently consumes." },
      { heading: "Choose the Right Model", text: "Platforms such as OpenAI, Google Gemini and DeepSeek each offer different strengths in reasoning, speed and pricing. We evaluate models against your real data to find the best balance of quality and cost." },
      { heading: "Integrate Securely", text: "AI features should be connected through a secure backend that controls exactly what data is shared. Sensitive information is filtered or anonymised, and every request is logged for transparency and compliance." },
      { heading: "Measure and Improve", text: "Once live, track response accuracy, user satisfaction and time saved. Continuous refinement of prompts, retrieval data and workflows ensures your AI features keep improving over time." },
    ],
    takeaways: ["Define a measurable problem before choosing a tool", "Compare models on your own data", "Route AI requests through a secure backend", "Track accuracy and ROI after launch"],
  },
  {
    slug: "react-native-vs-flutter",
    title: "React Native vs Flutter: Choosing the Right Framework in 2026",
    excerpt: "An objective comparison of the two leading cross-platform frameworks to help you choose the best foundation for your next iOS and Android application.",
    category: "Mobile Apps",
    date: "Nov 19, 2026",
    readTime: "6 min read",
    image: "/alphafusion/Gemini_Generated_Image_192cea835c17b77d.jpeg",
    body: [
      { heading: "One Codebase, Two Platforms", text: "Both React Native and Flutter allow a single team to build and maintain apps for iOS and Android, reducing development cost and keeping features consistent across devices." },
      { heading: "React Native Strengths", text: "React Native uses JavaScript and TypeScript, making it a natural choice for teams already working with React on the web. Its large ecosystem and native modules make integrations fast and flexible." },
      { heading: "Flutter Strengths", text: "Flutter renders its own UI using the Dart language, delivering highly consistent visuals and smooth animations. It is particularly strong for design-heavy apps that require a custom look and feel." },
      { heading: "Our Recommendation", text: "The right choice depends on your existing technology stack, design requirements and long-term roadmap. We assess these factors during discovery and recommend the framework that best supports your goals." },
    ],
    takeaways: ["Both frameworks reduce cost with a shared codebase", "React Native suits teams with web React experience", "Flutter excels in highly custom, animated interfaces", "Base the decision on your roadmap and team"],
  },
  {
    slug: "building-scalable-backend-apis",
    title: "Building Scalable Backend APIs with .NET and Node.js",
    excerpt: "Discover the architecture principles that keep your backend fast, secure and reliable as your user base grows from hundreds to millions.",
    category: "Backend Development",
    date: "Nov 16, 2026",
    readTime: "7 min read",
    image: "/alphafusion/Gemini_Generated_Image_aa14a190759af21e.jpeg",
    body: [
      { heading: "Design for Growth from Day One", text: "A scalable backend starts with a clean, modular architecture. Separating business logic, data access and external integrations makes it easier to optimise and scale individual parts of the system." },
      { heading: "Choose the Right Database Strategy", text: "Relational databases such as SQL Server and PostgreSQL provide strong consistency, while MongoDB offers flexibility for evolving data. Proper indexing and query optimisation often deliver the biggest performance gains." },
      { heading: "Security at Every Layer", text: "Authentication, role-based authorisation, input validation and encryption protect your data and your users. Rate limiting and monitoring help detect and stop abuse before it becomes a problem." },
      { heading: "Observe and Scale", text: "Logging, metrics and alerts provide visibility into how your system performs in production. With this insight, infrastructure can be scaled horizontally and bottlenecks resolved proactively." },
    ],
    takeaways: ["Modular architecture simplifies scaling", "Indexing and query tuning deliver major gains", "Apply security at every layer", "Monitoring enables proactive scaling"],
  },
  {
    slug: "must-have-wordpress-plugins",
    title: "Essential WordPress Plugins Every Business Website Needs",
    excerpt: "A curated guide to the plugin categories that keep your WordPress website secure, fast, search-friendly and easy to manage.",
    category: "WordPress",
    date: "Nov 13, 2026",
    readTime: "5 min read",
    image: "/alphafusion/Gemini_Generated_Image_840d01de0a8c615e.jpeg",
    body: [
      { heading: "Security and Backups", text: "A reliable security plugin with firewall protection and malware scanning, combined with automated off-site backups, is the foundation of every professional WordPress website." },
      { heading: "Performance and Caching", text: "Caching, image optimisation and script minification plugins dramatically improve load times, which directly influences user experience, conversions and search rankings." },
      { heading: "SEO and Analytics", text: "SEO plugins help manage meta tags, sitemaps and structured data, while analytics integrations provide insight into visitor behaviour and campaign performance." },
      { heading: "Keep It Lean", text: "Every plugin adds maintenance overhead. We recommend choosing well-supported plugins, removing unused ones and building custom functionality where it delivers better performance and control." },
    ],
    takeaways: ["Prioritise security and automated backups", "Caching and image optimisation boost speed", "SEO plugins improve search visibility", "Fewer, well-maintained plugins are better"],
  },
  {
    slug: "deploy-nextjs-on-vercel",
    title: "Deploying Next.js on Vercel: A Professional Step-by-Step Guide",
    excerpt: "Learn how to deploy, configure and monitor a production-ready Next.js application on Vercel with automated previews and zero-downtime releases.",
    category: "Cloud & DevOps",
    date: "Nov 10, 2026",
    readTime: "6 min read",
    image: "/alphafusion/Gemini_Generated_Image_2a7fa970a666621a.jpeg",
    body: [
      { heading: "Connect Your Repository", text: "Linking your GitHub repository to Vercel enables automatic deployments. Every pull request receives its own preview URL, allowing stakeholders to review changes before they go live." },
      { heading: "Configure Environments", text: "Environment variables, secrets and build settings are managed separately for development, preview and production, keeping sensitive credentials secure and configuration consistent." },
      { heading: "Custom Domains and SSL", text: "Adding a custom domain takes minutes, and SSL certificates are issued and renewed automatically, ensuring every visitor connects securely." },
      { heading: "Monitor in Production", text: "Built-in analytics, logs and performance insights help identify issues early. Combined with instant rollbacks, your team can release with confidence." },
    ],
    takeaways: ["Automatic preview deployments for every change", "Separate, secure environment configuration", "Free automatic SSL for custom domains", "Instant rollbacks for safe releases"],
  },
  {
    slug: "video-editing-for-brands",
    title: "How Professional Video Editing Elevates Your Brand",
    excerpt: "Explore why high-quality video content drives engagement and how a structured editing process turns raw footage into compelling brand stories.",
    category: "Video Editing",
    date: "Nov 07, 2026",
    readTime: "5 min read",
    image: "/alphafusion/Gemini_Generated_Image_9383aaf5fc4639cf.jpeg",
    body: [
      { heading: "Video Drives Engagement", text: "Video remains the most engaging content format across social media, websites and advertising. Well-edited videos capture attention quickly and communicate your message clearly." },
      { heading: "A Structured Editing Process", text: "Professional editing combines storytelling, pacing, colour grading, sound design and motion graphics. Tools such as Premiere Pro, After Effects and DaVinci Resolve enable cinematic results." },
      { heading: "Optimised for Every Platform", text: "Each platform has different formats and viewing habits. We tailor aspect ratios, durations and captions for Instagram, YouTube, TikTok and LinkedIn to maximise reach." },
      { heading: "Consistency Builds Recognition", text: "Consistent intros, typography, colours and audio branding help audiences recognise your content instantly and strengthen trust in your brand over time." },
    ],
    takeaways: ["Video is the most engaging content format", "Storytelling and pacing matter as much as visuals", "Tailor every edit to its platform", "Consistent branding builds recognition"],
  },
  {
    slug: "graphic-design-brand-identity",
    title: "Building a Strong Brand Identity Through Graphic Design",
    excerpt: "Understand the key elements of a professional brand identity and how consistent design builds trust, recognition and loyalty.",
    category: "Graphic Design",
    date: "Nov 04, 2026",
    readTime: "5 min read",
    image: "/alphafusion/Gemini_Generated_Image_34106b4e6159bdbe.jpeg",
    body: [
      { heading: "More Than a Logo", text: "A brand identity includes your logo, colour palette, typography, imagery and tone. Together, these elements create a recognisable and memorable experience across every touchpoint." },
      { heading: "Design with Purpose", text: "Every design decision should reflect your values and appeal to your target audience. Research and strategy ensure your visuals communicate the right message." },
      { heading: "Create a Brand Guideline", text: "A clear brand guideline documents how your identity should be used, ensuring consistency across your website, social media, print materials and advertising." },
      { heading: "Evolve Without Losing Recognition", text: "Strong brands refresh their visuals over time while preserving their core identity, staying modern without confusing loyal customers." },
    ],
    takeaways: ["Identity covers logo, colour, type and tone", "Strategy should guide every design choice", "Brand guidelines ensure consistency", "Refresh thoughtfully to stay relevant"],
  },
  {
    slug: "grow-business-with-website",
    title: "How a Modern Website Accelerates Business Growth",
    excerpt: "Learn why a fast, professional and conversion-focused website is one of the most valuable investments a growing business can make.",
    category: "Business Growth",
    date: "Nov 01, 2026",
    readTime: "5 min read",
    image: "/alphafusion/Gemini_Generated_Image_84749052f51db895.jpeg",
    body: [
      { heading: "Your First Impression", text: "For most customers, your website is the first interaction with your brand. A modern, professional design builds credibility within seconds and encourages visitors to explore further." },
      { heading: "Speed and Mobile Experience", text: "Fast load times and a seamless mobile experience reduce bounce rates and increase conversions. Search engines also reward performance with higher visibility." },
      { heading: "Designed to Convert", text: "Clear messaging, strong calls-to-action and simple contact forms turn visitors into leads. Every page should guide users towards a meaningful next step." },
      { heading: "Measure and Optimise", text: "Analytics reveal how visitors use your website. Regular testing and improvements ensure your website continues to generate more leads and revenue over time." },
    ],
    takeaways: ["Professional design builds instant credibility", "Speed and mobile experience drive conversions", "Clear calls-to-action generate leads", "Continuous optimisation increases ROI"],
  },
  {
    slug: "securing-web-apps",
    title: "Essential Security Practices for Modern Web Applications",
    excerpt: "Protect your users, data and reputation with proven security practices that should be part of every stage of development.",
    category: "Web Development",
    date: "Oct 29, 2026",
    readTime: "6 min read",
    image: "/alphafusion/Gemini_Generated_Image_af5b2abbe7e6440a.jpeg",
    body: [
      { heading: "Security by Design", text: "Security should be considered from the very first planning session, not added at the end. Threat modelling helps identify risks early, when they are easiest and cheapest to address." },
      { heading: "Validate and Sanitise Input", text: "All user input must be validated on the server. Parameterised queries prevent SQL injection, while output encoding protects against cross-site scripting attacks." },
      { heading: "Strong Authentication", text: "Secure password hashing, multi-factor authentication and properly scoped access tokens ensure that only authorised users can access sensitive data and features." },
      { heading: "Keep Everything Updated", text: "Outdated dependencies are one of the most common causes of breaches. Automated dependency scanning and regular updates keep your application protected against known vulnerabilities." },
    ],
    takeaways: ["Plan security from the start", "Validate all input on the server", "Use MFA and secure token handling", "Automate dependency updates"],
  },
  {
    slug: "best-coding-practices",
    title: "Clean Coding Practices for Scalable, Maintainable Software",
    excerpt: "The engineering habits our team follows to keep codebases readable, testable and easy to extend as projects grow.",
    category: "Tips & Tricks",
    date: "Oct 25, 2026",
    readTime: "5 min read",
    image: "/alphafusion/Gemini_Generated_Image_aa14a190759af21e.jpeg",
    body: [
      { heading: "Readability First", text: "Code is read far more often than it is written. Clear naming, small focused functions and consistent formatting make it easier for any developer to understand and improve the codebase." },
      { heading: "Automated Testing", text: "Unit and integration tests for critical features catch regressions early. Running them automatically in a CI pipeline ensures every change is verified before release." },
      { heading: "Code Reviews", text: "Peer reviews improve quality, share knowledge across the team and help maintain consistent standards throughout the project." },
      { heading: "Document Key Decisions", text: "Recording architectural decisions and setup instructions helps new team members become productive quickly and preserves valuable context for the future." },
    ],
    takeaways: ["Prioritise clear, readable code", "Automate tests in CI", "Use code reviews to maintain quality", "Document architectural decisions"],
  },
  {
    slug: "cloud-cost-optimization",
    title: "Cloud Cost Optimisation Strategies That Actually Work",
    excerpt: "Reduce your cloud spending without sacrificing performance by applying proven strategies for right-sizing, scaling and monitoring.",
    category: "Cloud & DevOps",
    date: "Oct 21, 2026",
    readTime: "5 min read",
    image: "/alphafusion/Gemini_Generated_Image_2a7fa970a666621a.jpeg",
    body: [
      { heading: "Understand Your Spending", text: "Detailed cost reports and resource tagging reveal exactly where your budget goes, making it easy to identify waste and prioritise savings." },
      { heading: "Right-Size Resources", text: "Many servers run far below capacity. Matching instance sizes to real usage can reduce costs significantly without affecting performance." },
      { heading: "Automate Scaling", text: "Auto-scaling adds resources during peak demand and removes them when traffic drops, so you only pay for what you actually use." },
      { heading: "Review Regularly", text: "Monthly reviews of unused storage, idle environments and pricing plans ensure your infrastructure stays efficient as your business evolves." },
    ],
    takeaways: ["Tag resources to track spending", "Right-size underused servers", "Use auto-scaling for variable traffic", "Review costs every month"],
  },
];

export const blogCategories = [
  { name: "Web Development", icon: CodeXml },
  { name: "Mobile Apps", icon: Smartphone },
  { name: "Backend Development", icon: Server },
  { name: "WordPress", icon: Globe },
  { name: "AI & Technology", icon: Bot },
  { name: "Cloud & DevOps", icon: Cloud },
  { name: "Video Editing", icon: Clapperboard },
  { name: "Graphic Design", icon: PenTool },
  { name: "Business Growth", icon: TrendingUp },
  { name: "Tips & Tricks", icon: Lightbulb },
];
