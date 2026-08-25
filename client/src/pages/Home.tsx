import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Terminal, 
  Zap, 
  Shield, 
  Layers, 
  ArrowUpRight, 
  Cpu, 
  Smartphone, 
  Globe, 
  Users, 
  Menu, 
  X, 
  MessageSquare, 
  Phone, 
  Mail, 
  MapPin,
  BookOpen,
  Search,
  Sparkles,
  Check,
  Send,
  Calendar,
  User,
  Bot
} from "lucide-react";
import { toast } from "sonner";
import SplineScene from "@/components/SplineScene";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";


export default function Home() {
  const [mobileMenuOpen, setMenuOpen] = useState(false);
  const [activeWork, setActiveWork] = useState(0);
  const [bootComplete, setBootComplete] = useState(false);
  const [bootLogs, setBootLogs] = useState<string[]>([]);
  const [activeResourceTab, setActiveResourceTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [selectedGuide, setSelectedGuide] = useState<any | null>(null);
  
  // Cybernetic Neural Chat State
  const [chatOpen, setChatOpen] = useState(false);
  const [chatStep, setChatStep] = useState(0); // 0: intro, 1: name, 2: goals, 3: calendar, 4: complete
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<Array<{ sender: "bot" | "user"; text: string; timestamp: string; isCalendar?: boolean }>>([
    {
      sender: "bot",
      text: "AI CONSULTATION PORTAL ACTIVE. I am Angel's virtual assistant. Before we schedule your call with Angel, let's gather some details about your business.",
      timestamp: "19:42:01"
    },
    {
      sender: "bot",
      text: "First, what is your name or company name?",
      timestamp: "19:42:02"
    }
  ]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    needs: "all",
    message: ""
  });

  // Futuristic boot sequence log simulation
  useEffect(() => {
    const logs = [
      "PICHARDO_CORE v1.0.0 INITIALIZING...",
      "ALLOCATING NEURAL ADAPTER MEMORY...",
      "ESTABLISHING SECURE PROTOCOL SOCKET...",
      "CONNECTING TO AI APP PIPELINES...",
      "LOADING WORKFLOW AUTOMATION WEBHOOKS...",
      "SYNCING ANGEL PICHARDO CORE ARCHITECTURE...",
      "NEXBOT 3D ROBOT CORE ONLINE.",
      "SYSTEMS FULLY FUNCTIONAL."
    ];

    let currentLogIndex = 0;
    const interval = setInterval(() => {
      if (currentLogIndex < logs.length) {
        setBootLogs(prev => [...prev, logs[currentLogIndex]]);
        currentLogIndex++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setBootComplete(true);
        }, 800);
      }
    }, 250);

    return () => clearInterval(interval);
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("CONSULTATION REQUEST RECEIVED. Angel will contact you shortly.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      needs: "all",
      message: ""
    });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubscribed(true);
    toast.success("NEURAL DISPATCH SUBSCRIPTION CONFIRMED. Welcome aboard.");
  };

  // Cybernetic Chat Message Handler
  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || chatInput;
    if (!text.trim()) return;

    const timestamp = new Date().toLocaleTimeString("en-US", { hour12: false });
    
    // Append User Message
    const updatedMessages = [...chatMessages, { sender: "user" as const, text, timestamp }];
    setChatMessages(updatedMessages);
    if (!textToSend) setChatInput("");

    // Process Step
    setTimeout(() => {
      const responseTimestamp = new Date().toLocaleTimeString("en-US", { hour12: false });
      
      if (chatStep === 0) {
        // We received the Name
        setChatStep(1);
        setChatMessages(prev => [
          ...prev,
          {
            sender: "bot",
            text: `Acknowledged, ${text}. What are your main goals? What custom AI solutions or automations are you trying to accomplish in your organization?`,
            timestamp: responseTimestamp
          }
        ]);
      } else if (chatStep === 1) {
        // We received the Goals
        setChatStep(2);
        setChatMessages(prev => [
          ...prev,
          {
            sender: "bot",
            text: "Thank you. Your requirements have been logged successfully.",
            timestamp: responseTimestamp
          },
          {
            sender: "bot",
            text: "I am now looking up available times on Angel's calendar to book your free AI consultation call. Please select a convenient slot below to finalize:",
            timestamp: responseTimestamp,
            isCalendar: true
          }
        ]);
      }
    }, 1000);
  };

  const handleBookSlot = (timeSlot: string) => {
    const responseTimestamp = new Date().toLocaleTimeString("en-US", { hour12: false });
    setChatStep(3);
    setChatMessages(prev => [
      ...prev,
      {
        sender: "user",
        text: `I'll book the ${timeSlot} slot.`,
        timestamp: responseTimestamp
      },
      {
        sender: "bot",
        text: `EXCELLENT CHOICE. Your systems diagnostic call is officially locked in for ${timeSlot}!`,
        timestamp: responseTimestamp
      },
      {
        sender: "bot",
        text: "A secure calendar invitation has been dispatched to your neural link. Angel is looking forward to bringing your custom AI solutions to life.",
        timestamp: responseTimestamp
      }
    ]);
  };



  // Resources Data - Value-packed free blueprints, prompting skills, and workflow automations
  const resources = [
    {
      id: "chatgpt-prompting",
      title: "Write Like a Human, Not a Robot",
      category: "prompting",
      desc: "My proprietary prompt architecture that completely eliminates corporate fluff and robotic 'AI slop'. Dissects your voice to write engaging, highly converting copy.",
      fileSize: "4.2 MB",
      downloads: "1,420+",
      difficulty: "Intermediate",
      tools: ["ChatGPT", "Claude 3.5"],
      content: {
        subtitle: "Write Like a Human Prompt v2.1",
        overview: "This framework trains ChatGPT to write exactly like you, completely bypassing generic AI buzzwords and robotic structures.",
        steps: [
          {
            title: "Phase 1: Style Rules & Banned Words",
            text: "Enforce strict styling constraints. Ban overused AI phrases ('delve', 'elevate', 'unlock', 'game-changer', 'next-level') and define your desired pacing."
          },
          {
            title: "Phase 2: Tone Analysis & Context",
            text: "Feed the system 3-5 of your top-performing organic posts to let it dissect your vocabulary, sentence structure, and use of humor."
          },
          {
            title: "Phase 3: Execution & Output",
            text: "Generate on-brand, high-converting social copy and email sequences that sound completely hand-crafted."
          }
        ],
        codeSnippet: `// Copy-Paste Brand Voice Architect Prompt
You are my expert writing assistant. Follow these style rules in every reply:
1. Do not use em dashes (—) or overused AI words: delve, elevate, unlock, transform, next-level.
2. Keep sentences punchy, conversational, and direct.
3. Analyze these 3 past captions to extract my tone: [PASTE CAPTIONS]
Now, write an engaging post about: [INSERT TOPIC]`
      }
    },
    {
      id: "claude-automation",
      title: "The God Mode Prompt Framework",
      category: "prompting",
      desc: "A high-performance prompt architecture that pushes any AI model beyond generic answers into expert-level strategic thinking and cross-domain synthesis.",
      fileSize: "5.1 MB",
      downloads: "1,640+",
      difficulty: "Advanced",
      tools: ["ChatGPT", "Claude 3.5"],
      content: {
        subtitle: "The God Mode Prompt v1.4",
        overview: "Unlock expert-level output by structuring the model's cognitive loop, forcing it to critique its own reasoning before responding.",
        steps: [
          {
            title: "Step 1: Role Definition",
            text: "Instruct the AI to act as a world-class strategist with deep expertise in systems automation and workflow architecture."
          },
          {
            title: "Step 2: Self-Critique Loop",
            text: "Force the model to analyze its initial draft, list 3 flaws or generic assumptions, and rewrite the solution to address them."
          },
          {
            title: "Step 3: Final Output Generation",
            text: "Output a hyper-vetted, highly detailed execution plan tailored to the specific business constraints."
          }
        ],
        codeSnippet: `// God Mode Prompt Template
Act as an expert Systems Architect.
Analyze this request: [INSERT REQUEST]
Before answering, write a list of 3 hidden bottlenecks or assumptions.
Critique your initial thoughts, then output the final, highly optimized execution blueprint.`
      }
    },
    {
      id: "ai-app-stack",
      title: "Interactive Story Sequence Builder",
      category: "automation",
      desc: "My automated sequence map to guide Instagram story viewers through a structured, interactive poll sequence that drives massive DM conversions on autopilot.",
      fileSize: "3.1 MB",
      downloads: "2,110+",
      difficulty: "Intermediate",
      tools: ["Make.com", "ManyChat", "ChatGPT"],
      content: {
        subtitle: "Interactive Story Sequence Builder v3.0",
        overview: "Automate lead qualification on your Instagram Stories. Guide viewers through a multi-slide story arc that prompts them to comment or reply.",
        steps: [
          {
            title: "Slide 1: Agitate the Problem",
            text: "Use a poll sticker asking a polarizing question about a common industry bottleneck to get immediate taps."
          },
          {
            title: "Slide 2: Present the Core Solution",
            text: "Reveal the high-level custom AI solution and show the massive efficiency gains it unlocks."
          },
          {
            title: "Slide 3: Trigger DM Automation",
            text: "Add a clear CTA telling users to reply with a specific keyword (e.g., 'SYSTEM') to receive the full guide instantly."
          }
        ],
        codeSnippet: `// Story Sequence Prompt
Create a 5-slide Instagram Story sequence about [INSERT TOPIC] for [DESCRIBE AUDIENCE].
Each slide must specify:
1. Exact overlay text (under 15 words)
2. Suggested sticker type (Poll, Slider, Question, Link)
3. Actionable CTA to trigger ManyChat automation on the final slide.`
      }
    },
    {
      id: "neural-marketing",
      title: "Learn Any Skill in 3 Simple Steps",
      category: "prompting",
      desc: "Turn any AI model into a world-class interactive tutor that builds a custom syllabus, teaches complex concepts, and adapts to your exact learning pace.",
      fileSize: "5.4 MB",
      downloads: "1,850+",
      difficulty: "Beginner",
      tools: ["ChatGPT", "Claude", "Gemini"],
      content: {
        subtitle: "The Interactive Tutor Protocol v1.1",
        overview: "Convert AI from an answer engine into a structured, adaptive learning partner that tests your comprehension in real-time.",
        steps: [
          {
            title: "Step 1: Custom Syllabus Generation",
            text: "Prompt the AI to break down the topic into 5 progressive modules tailored to your current background."
          },
          {
            title: "Step 2: Interactive Concept Delivery",
            text: "Instruct the AI to teach one concept at a time, using analogies and real-world case studies instead of textbook definitions."
          },
          {
            title: "Step 3: Comprehension Check & Feedback",
            text: "The AI quizzes you on the concept, analyzes your answers, corrects misunderstandings, and unlocks the next module."
          }
        ],
        codeSnippet: `// Interactive Tutor Prompt
Act as my expert personal tutor for: [INSERT TOPIC].
Create a 5-part syllabus. Teach me Module 1.
Explain it like I am a beginner, using a memorable analogy.
At the end, ask me 1 question to test my understanding. Do not move to Module 2 until I answer correctly.`
      }
    }
  ];

  const filteredResources = resources.filter(resource => {
    const matchesTab = activeResourceTab === "all" || resource.category === activeResourceTab;
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          resource.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          resource.tools.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTab && matchesSearch;
  });

  const selectedWorks = [
    {
      title: "AI Powered Customer Engine",
      desc: "Custom intelligent support and lead qualification agents, designed to strengthen conversion and response speed for businesses globally.",
      image: "/manus-storage/ai-systems_4d219dcf.png",
      terminalLogs: [
        "INITIALIZING SUPPORT_BOT_v3...",
        "VECTOR DB CONNECTION: ACTIVE",
        "KNOWLEDGE GRAPH INDEXED: 14,200 NODES",
        "AVG RESPONSE LATENCY: 140ms",
        "SUCCESS_RATE: 98.4%"
      ],
      metrics: {
        uptime: "99.99%",
        latency: "140ms",
        efficiency: "+240%"
      }
    },
    {
      title: "Autonomous Content Pipelines",
      desc: "Multi channel content generation and branding workflows, running 100% on autopilot using advanced LLM pipelines.",
      image: "/manus-storage/automation_9da7b613.png",
      terminalLogs: [
        "BOOTING SCHEDULER_ENGINE...",
        "CONNECTED TO CLAUDE_3.5_SONNET",
        "MEDIA GENERATOR PIPELINE: SYNCED",
        "AUTO BATCH QUEUE: 48 POSTS ARMED",
        "ENGAGEMENT_MULTIPLIER: 4.2x"
      ],
      metrics: {
        uptime: "100.00%",
        latency: "850ms",
        efficiency: "4.2x Growth"
      }
    },
    {
      title: "Neural Client Acquisition Scrapers",
      desc: "Automated high intent lead extraction and personalized South Florida cold outreach system, driving consistent qualified pipeline.",
      image: "/manus-storage/consulting_06b9f22c.png",
      terminalLogs: [
        "LAUNCHING ACQUISITION_PROTOCOL...",
        "TARGET FILTERS ARMED: B2B SAAS",
        "SCRAPING LIVE REPOSITORIES...",
        "PERSONALIZATION MATRIX: STABLE",
        "CONVERSION_BOOST: +310%"
      ],
      metrics: {
        uptime: "99.95%",
        latency: "410ms",
        efficiency: "+310%"
      }
    }
  ];

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  } as const;

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  } as const;

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-emerald-500 selection:text-black relative overflow-x-hidden font-sans">
      
      {/* 3D ROBOT CORE BACKGROUND */}
      <div className="fixed inset-0 w-full h-full z-0 opacity-40 pointer-events-auto">
        <SplineScene scene="https://prod.spline.design/gX39D0-9z4u3U4fW/scene.splinecode" />
      </div>

      {/* Futuristic Grid Overlay */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] pointer-events-none z-10 opacity-15" />

      {/* Top Cyber Header */}
      <div className="fixed top-0 left-0 w-full bg-black/60 backdrop-blur-md border-b border-white/5 z-40 px-6 py-3 font-mono text-[9px] tracking-widest text-white/40 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>SYS_STATUS: ONLINE</span>
          <span className="hidden sm:inline">|</span>
          <span className="hidden sm:inline">REMOTE DELIVERY: ENABLED</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden md:inline">ENCRYPTION: AES_256_GCM</span>
          <span>LATENCY: 42ms</span>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header className="fixed top-9 left-0 w-full bg-black/40 backdrop-blur-lg border-b border-white/10 z-40">
        <div className="container mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
          <a href="#" className="font-sans font-black tracking-tighter text-xl uppercase flex items-center gap-2">
            PICHARDO <span className="text-white/40">MARKETING</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-[10px] font-mono tracking-widest uppercase text-white/60">
            <a href="#solutions" className="hover:text-white transition-colors">Solutions</a>
            <a href="#work" className="hover:text-white transition-colors">Selected Work</a>
            <a href="#vault" className="hover:text-white transition-colors">AI Vault</a>
            <a href="#about" className="hover:text-white transition-colors">About Us</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </nav>

          {/* Call CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={() => setChatOpen(true)}
              className="px-6 py-2.5 border border-white/20 text-[10px] font-mono tracking-widest uppercase hover:bg-white hover:text-black hover:border-white transition-all cursor-pointer"
            >
              Book Call
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMenuOpen(!mobileMenuOpen)} 
            className="flex h-10 w-10 items-center justify-center border border-white/10 md:hidden hover:bg-white/5 transition-colors"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
              className="md:hidden border-b border-white/10 bg-[#050505] w-full"
            >
              <div className="container mx-auto px-6 py-8 flex flex-col gap-6 text-xs font-mono tracking-widest uppercase text-white/60">
                <a onClick={() => setMenuOpen(false)} href="#solutions" className="hover:text-white">Solutions</a>
                <a onClick={() => setMenuOpen(false)} href="#work" className="hover:text-white">Selected Work</a>
                <a onClick={() => setMenuOpen(false)} href="#vault" className="hover:text-white">AI Vault</a>
                <a onClick={() => setMenuOpen(false)} href="#about" className="hover:text-white">About Us</a>
                <a onClick={() => setMenuOpen(false)} href="#contact" className="hover:text-white">Contact</a>
                <button 
                  onClick={() => {
                    setMenuOpen(false);
                    setChatOpen(true);
                  }}
                  className="px-5 py-3 border border-white/20 text-center text-xs font-mono tracking-widest uppercase hover:bg-white hover:text-black transition-all cursor-pointer"
                >
                  Book Call
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO SECTION - Warm, Personal, yet Cybernetic */}
      <section className="relative min-h-screen w-full flex items-center justify-start overflow-hidden pt-40 md:pt-48 pb-20 pointer-events-none">
        <div className="container mx-auto px-6 md:px-12 relative z-10 w-full pointer-events-none">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pointer-events-none">
            
            {/* Left Content Column */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="lg:col-span-8 space-y-8 pointer-events-none select-none"
            >
              {/* Hybrid Tag */}
              <motion.div 
                variants={fadeInUp}
                className="inline-flex items-center gap-3 px-3 py-1.5 border border-white/10 bg-black/40 backdrop-blur-md pointer-events-auto select-none"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[9px] font-mono tracking-[0.2em] uppercase text-white/60">
                ANGEL PICHARDO // AI HYBRID PROTOCOL
                </span>
              </motion.div>

              {/* Reverted High-Impact Title */}
              <div className="space-y-3 pointer-events-auto">
                <motion.h1 
                  variants={fadeInUp}
                  className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-sans font-black tracking-tighter uppercase leading-none text-white select-none"
                >
                  AI-HUMAN<br />
                  <span className="text-white/40">HYBRID ENGINE</span>
                </motion.h1>
                <motion.div 
                  variants={fadeInUp}
                  className="text-[10px] sm:text-xs font-mono tracking-[0.2em] text-emerald-400 uppercase font-bold leading-normal"
                >
                  // POWERED BY AI. BROUGHT TO LIFE BY HUMAN BRAINS.
                </motion.div>
              </div>

              {/* Value Prop - Warm, authoritative, and direct */}
              <motion.p 
                variants={fadeInUp}
                className="text-xs sm:text-sm text-white/70 max-w-2xl font-mono uppercase tracking-widest leading-relaxed pointer-events-auto select-none"
              >
                Pichardo Marketing installs custom AI solutions to eliminate manual bottlenecks, maximize production, and scale client acquisition on autopilot. No fluff—just practical systems for ambitious businesses, delivered remotely.
              </motion.p>

              {/* CTAs */}
              <motion.div 
                variants={fadeInUp}
                className="flex flex-col sm:flex-row gap-4 pt-4 pointer-events-auto"
              >
                <button 
                  onClick={() => {
                    const element = document.getElementById("vault");
                    if (element) element.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="h-14 px-8 bg-white text-black font-bold tracking-widest uppercase text-xs hover:bg-white/90 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(255,255,255,0.1)] border border-white/10"
                >
                  ACCESS AI VAULT <BookOpen className="h-4 w-4" />
                </button>
                <button 
                  onClick={() => setChatOpen(true)}
                  className="h-14 px-8 border border-white/20 backdrop-blur-sm text-white font-bold tracking-widest uppercase text-xs hover:bg-white/5 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  BOOK AI CONSULTATION <ArrowUpRight className="h-4 w-4" />
                </button>
              </motion.div>
            </motion.div>
            
          </div>
        </div>
      </section>

      {/* SOLUTIONS & CAPABILITIES SECTION - High-tech grid */}
      <section id="solutions" className="py-32 bg-black/90 border-t border-white/10 relative z-20">
        <div className="container mx-auto px-6 md:px-12">
          <div className="space-y-4 max-w-xl mb-20">
            <span className="text-xs font-mono tracking-widest uppercase text-white/40">Our Capabilities</span>
            <h2 className="text-4xl md:text-6xl font-sans font-black uppercase tracking-tighter leading-none">
              AI SYSTEMS INSTALLATION
            </h2>
            <p className="text-sm text-white/60 leading-relaxed font-light">
              Unlike traditional marketing agencies that rely on bloated human hours and manual tasks, we install autonomous AI systems that execute your marketing, client acquisition, and operations on autopilot.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Cap 1 */}
            <div className="border border-white/10 bg-black p-8 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-white/30" />
              <div className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-white/30" />
              <div className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-white/30" />
              <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-white/30" />
              
              <div className="h-12 w-12 border border-white/10 flex items-center justify-center mb-8 text-emerald-400">
                <Cpu className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold uppercase tracking-wider mb-4">Custom AI Solutions</h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                We design and build bespoke AI software systems tailored specifically to your organizational structure, bypassing manual operations with neural intelligence.
              </p>
            </div>

            {/* Cap 2 */}
            <div className="border border-white/10 bg-black p-8 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-white/30" />
              <div className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-white/30" />
              <div className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-white/30" />
              <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-white/30" />
              
              <div className="h-12 w-12 border border-white/10 flex items-center justify-center mb-8 text-emerald-400">
                <Zap className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold uppercase tracking-wider mb-4">Workflow Automation</h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                Connect your CRM, social media channels, and databases into a single, unified machine. Automate lead qualification, content distribution, and administrative tasks.
              </p>
            </div>

            {/* Cap 3 */}
            <div className="border border-white/10 bg-black p-8 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-white/30" />
              <div className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-white/30" />
              <div className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-white/30" />
              <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-white/30" />
              
              <div className="h-12 w-12 border border-white/10 flex items-center justify-center mb-8 text-emerald-400">
                <Users className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold uppercase tracking-wider mb-4">Intelligent Lead Systems</h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                Extract high-intent prospects, qualify them via autonomous conversational bots, and drop pre-sold leads straight into your sales pipeline 24/7.
              </p>
            </div>

            {/* Cap 4 */}
            <div className="border border-white/10 bg-black p-8 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-white/30" />
              <div className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-white/30" />
              <div className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-white/30" />
              <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-white/30" />
              
              <div className="h-12 w-12 border border-white/10 flex items-center justify-center mb-8 text-emerald-400">
                <Smartphone className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold uppercase tracking-wider mb-4">Mobile Marketing Solutions</h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                Reach your audience directly on their devices. From automated SMS campaigns to localized geo-targeted mobile advertising sequences that convert.
              </p>
            </div>

            {/* Cap 5 */}
            <div className="border border-white/10 bg-black p-8 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-white/30" />
              <div className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-white/30" />
              <div className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-white/30" />
              <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-white/30" />
              
              <div className="h-12 w-12 border border-white/10 flex items-center justify-center mb-8 text-emerald-400">
                <Globe className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold uppercase tracking-wider mb-4">Website Design & Content</h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                Stunning, lightning-fast responsive websites engineered for high conversions and Local SEO optimization to capture organic traffic across South Florida.
              </p>
            </div>

            {/* Cap 6 */}
            <div className="border border-white/10 bg-black p-8 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-white/30" />
              <div className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-white/30" />
              <div className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-white/30" />
              <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-white/30" />
              
              <div className="h-12 w-12 border border-white/10 flex items-center justify-center mb-8 text-emerald-400">
                <Shield className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold uppercase tracking-wider mb-4">Social Media Branding</h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                Establish high-authority positioning across organic networks. Deploy interactive story conversion sequences and AI-assisted strategic branding assets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* THE PICHARDO AI VAULT - Value-Packed Lead Gen System */}
      <section id="vault" className="py-32 bg-black/80 backdrop-blur-md border-t border-white/10 relative z-20">
        <div className="container mx-auto px-6 md:px-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="space-y-4 max-w-xl">
              <span className="text-xs font-mono tracking-widest uppercase text-white/40">Open Source Intel</span>
              <h2 className="text-4xl md:text-6xl font-sans font-black uppercase tracking-tighter leading-none">
                THE PICHARDO AI VAULT
              </h2>
              <p className="text-sm text-white/60 leading-relaxed font-light">
                Everything I know, fully mapped. Grab my copy paste ChatGPT prompting frameworks, Claude workflow automation JSON blueprints, and AI development stack guides for free. No opt-in required.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
              <input 
                type="text"
                placeholder="Search blueprints..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 pl-12 pr-4 py-3 text-xs font-mono tracking-wider uppercase focus:outline-none focus:border-white/40 transition-colors text-white"
              />
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-white/10 pb-6 mb-12 font-mono text-[10px] tracking-widest uppercase">
            {["all", "prompting", "automation", "apps", "marketing"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveResourceTab(tab)}
                className={`px-4 py-2 border transition-all ${
                  activeResourceTab === tab 
                    ? "bg-white text-black border-white font-bold" 
                    : "bg-transparent text-white/40 border-white/10 hover:text-white hover:border-white/20"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Resources Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredResources.map((resource) => (
                <motion.div
                  layout
                  key={resource.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4 }}
                  className="border border-white/10 bg-black p-8 relative flex flex-col justify-between group overflow-hidden"
                >
                  {/* Accent Corners */}
                  <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-white/30" />
                  <div className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-white/30" />
                  <div className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-white/30" />
                  <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-white/30" />

                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono tracking-widest text-emerald-400 uppercase bg-emerald-500/10 px-2.5 py-1">
                        {resource.category}
                      </span>
                      <span className="text-[9px] font-mono tracking-widest text-white/40">
                        {resource.fileSize} // {resource.downloads} DLs
                      </span>
                    </div>

                    <h3 className="text-xl font-sans font-black uppercase tracking-tight group-hover:text-emerald-400 transition-colors">
                      {resource.title}
                    </h3>

                    <p className="text-xs text-white/60 leading-relaxed font-light">
                      {resource.desc}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {resource.tools.map((tool, idx) => (
                        <span key={idx} className="text-[8px] font-mono tracking-widest uppercase bg-white/5 border border-white/10 px-2 py-0.5 text-white/50">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-8 border-t border-white/10 mt-8 flex items-center justify-between">
                    <span className="text-[9px] font-mono tracking-widest text-white/30 uppercase">
                      DIFFICULTY: {resource.difficulty}
                    </span>
                    <button
                      onClick={() => setSelectedGuide(resource)}
                      className="inline-flex items-center gap-2 text-[10px] font-mono tracking-widest uppercase text-emerald-400 hover:text-emerald-300 transition-colors border-b border-emerald-500/40 pb-1"
                    >
                      SEE SYSTEM GUIDE <Sparkles className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Immersive Cybernetic Side Sheet for Guide Content */}
          <Sheet open={selectedGuide !== null} onOpenChange={(open) => { if (!open) setSelectedGuide(null); }}>
            <SheetContent className="w-full sm:max-w-2xl bg-black/95 border-l border-white/10 text-white p-0 overflow-y-auto font-sans">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] pointer-events-none z-10 opacity-20" />
              
              {selectedGuide && (
                <div className="p-8 sm:p-12 space-y-8 relative z-20">
                  {/* Top Header details with accessible SheetHeader, SheetTitle and SheetDescription */}
                  <SheetHeader className="space-y-4 border-b border-white/10 pb-6 text-left">
                    <div className="flex items-center gap-3">
                      <span className="text-[9px] font-mono tracking-widest text-emerald-400 bg-emerald-500/10 px-2.5 py-1 uppercase">
                        {selectedGuide.category}
                      </span>
                      <span className="text-[9px] font-mono tracking-widest text-white/40">
                        DIFFICULTY: {selectedGuide.difficulty}
                      </span>
                    </div>
                    <SheetTitle className="text-2xl sm:text-4xl font-sans font-black uppercase tracking-tight text-white leading-tight">
                      {selectedGuide.title}
                    </SheetTitle>
                    <SheetDescription className="text-xs sm:text-sm font-mono tracking-widest text-white/50 uppercase">
                      {selectedGuide.content?.subtitle || "SECURE SYSTEM INTEL"}
                    </SheetDescription>
                  </SheetHeader>

                  {/* UNLOCKED FULL GUIDE CONTENT */}
                  <div className="space-y-8">
                    {/* Overview */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-mono tracking-widest text-emerald-400 uppercase">
                        // PROTOCOL OVERVIEW
                      </h4>
                      <p className="text-sm text-white/70 leading-relaxed font-light">
                        {selectedGuide.content?.overview}
                      </p>
                    </div>

                    {/* Step-by-Step Interactive Guide */}
                    <div className="space-y-6">
                      <h4 className="text-xs font-mono tracking-widest text-emerald-400 uppercase">
                        // EXECUTION PIPELINE
                      </h4>
                      <div className="space-y-4">
                        {selectedGuide.content?.steps.map((step: any, index: number) => (
                          <div key={index} className="border border-white/5 bg-white/[0.02] p-5 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500/50" />
                            <div className="space-y-2">
                              <span className="text-[9px] font-mono tracking-widest text-white/30 uppercase">
                                STEP 0{index + 1}
                              </span>
                              <h5 className="text-sm font-sans font-bold uppercase text-white">
                                {step.title}
                              </h5>
                              <p className="text-xs text-white/60 leading-relaxed font-light">
                                {step.text}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Code Snippet / Copy-Paste Prompt */}
                    {selectedGuide.content?.codeSnippet && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-mono tracking-widest text-emerald-400 uppercase">
                            // COPY-PASTE PROTOCOL CORE
                          </h4>
                          <button 
                            onClick={() => {
                              navigator.clipboard.writeText(selectedGuide.content.codeSnippet);
                              toast.success("BLUEPRINT COPY SUCCESSFUL. System ready for import.");
                            }}
                            className="text-[9px] font-mono tracking-widest uppercase text-white/40 hover:text-white transition-colors border border-white/10 px-2 py-1 bg-white/5"
                          >
                            COPY BLUEPRINT
                          </button>
                        </div>
                        <pre className="bg-black border border-white/10 p-5 font-mono text-xs text-emerald-200/90 overflow-x-auto whitespace-pre-wrap leading-relaxed">
                          {selectedGuide.content.codeSnippet}
                        </pre>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </SheetContent>
          </Sheet>

          {/* THE NEURAL DISPATCH - Lead Capture Terminal */}
          <div className="mt-20 border border-white/10 bg-black/90 p-8 md:p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] pointer-events-none opacity-10" />
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/40" />
            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/40" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/40" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/40" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 border border-white/10 bg-white/5">
                  <Terminal className="h-3 w-3 text-emerald-400" />
                  <span className="text-[8px] font-mono tracking-widest uppercase text-white/60">ESTABLISHING FEED // NEURAL DISPATCH</span>
                </div>
                <h3 className="text-2xl md:text-4xl font-sans font-black uppercase tracking-tight">
                  SUBSCRIBE TO THE NEURAL DISPATCH
                </h3>
                <p className="text-xs text-white/60 font-mono uppercase tracking-wider leading-relaxed">
                  Join South Florida founders, marketers, and operators. Get weekly breakdowns of newly deployed custom AI solutions, automated workflows, and tactical prompting strategies. Zero fluff.
                </p>
              </div>

              <div className="lg:col-span-5">
                {newsletterSubscribed ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="border border-emerald-500/20 bg-emerald-500/5 p-6 text-center space-y-2"
                  >
                    <Check className="h-6 w-6 text-emerald-400 mx-auto" />
                    <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-400">CONNECTION STABLE</h4>
                    <p className="text-[10px] font-mono text-white/60 uppercase">You are now wired into the Neural Dispatch.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3">
                    <input 
                      type="email" 
                      required
                      placeholder="ENTER EMAIL PROTOCOL..."
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      className="flex-1 bg-white/5 border border-white/10 px-4 py-3.5 text-xs font-mono tracking-widest uppercase focus:outline-none focus:border-white/40 text-white"
                    />
                    <button 
                      type="submit"
                      className="h-12 px-6 bg-white text-black font-mono font-bold text-[10px] tracking-widest uppercase hover:bg-white/90 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      CONNECT <Send className="h-3.5 w-3.5" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SELECTED WORK SECTION */}
      <section id="work" className="py-32 bg-black border-t border-white/10 relative z-20">
        <div className="container mx-auto px-6 md:px-12">
          
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
            <div className="space-y-4">
              <span className="text-xs font-mono tracking-widest uppercase text-white/40">SYSTEM DEPLOYMENTS</span>
              <h2 className="text-4xl md:text-6xl font-sans font-black uppercase tracking-tighter leading-none">
                SELECTED WORK
              </h2>
            </div>

            {/* Terminal Tab Switchers */}
            <div className="flex gap-2 border border-white/10 p-1 bg-black font-mono text-[10px] tracking-widest uppercase">
              {selectedWorks.map((work, index) => (
                <button
                  key={index}
                  onClick={() => setActiveWork(index)}
                  className={`px-4 py-2 transition-colors ${
                    activeWork === index 
                      ? "bg-white text-black font-bold" 
                      : "text-white/40 hover:text-white"
                  }`}
                >
                  PROJECT 0{index + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Cybernetic Interactive Terminal Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-10 border border-white/10 bg-black/90 relative overflow-hidden">
            {/* Scanline visual overlays */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] pointer-events-none z-10 opacity-30" />
            
            {/* Tech corner accents */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/40" />
            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/40" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/40" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/40" />

            {/* Left: Terminal Log Feed */}
            <div className="lg:col-span-3 p-8 flex flex-col justify-between font-mono text-[10px] tracking-wider min-h-[350px]">
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="text-white/40">SYSTEM DIAGNOSTIC</span>
                  <span className="text-emerald-400 animate-pulse">● RUNNING</span>
                </div>
                
                <div className="space-y-2 min-h-[160px] flex flex-col justify-end">
                  {selectedWorks[activeWork].terminalLogs.map((log, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <span className="text-white/20">&gt;</span>
                      <span className="text-white/80">{log}</span>
                    </div>
                  ))}
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                    className="h-3 w-1.5 bg-white"
                  />
                </div>
              </div>

              {/* Live Status Indicators */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 mt-6 text-center">
                <div>
                  <span className="text-[9px] text-white/40 block">UPTIME</span>
                  <span className="text-white font-bold">{selectedWorks[activeWork].metrics.uptime}</span>
                </div>
                <div>
                  <span className="text-[9px] text-white/40 block">LATENCY</span>
                  <span className="text-white font-bold">{selectedWorks[activeWork].metrics.latency}</span>
                </div>
                <div>
                  <span className="text-[9px] text-white/40 block">EFFICIENCY</span>
                  <span className="text-emerald-400 font-bold">{selectedWorks[activeWork].metrics.efficiency}</span>
                </div>
              </div>
            </div>

            {/* Center: System Image Visualizer */}
            <div className="lg:col-span-4 bg-[#0a0a0a] relative min-h-[350px] group overflow-hidden border-x border-white/10">
              {/* Scanline visual overlays */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] pointer-events-none z-10 opacity-30" />

              <AnimatePresence mode="wait">
                <motion.div 
                  key={activeWork}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  className="w-full h-full absolute inset-0"
                >
                  <img 
                    src={selectedWorks[activeWork].image} 
                    alt={selectedWorks[activeWork].title} 
                    className="w-full h-full object-cover grayscale contrast-125 group-hover:scale-105 transition-all duration-700"
                  />
                  {/* Glowing cybernetic gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right: Project Text Details */}
            <div className="lg:col-span-3 bg-black p-8 flex flex-col justify-between relative min-h-[350px]">
              <div className="space-y-6">
                <span className="text-[9px] font-mono tracking-widest text-white/40 uppercase block">CORE CASE STUDY</span>
                <AnimatePresence mode="wait">
                  <motion.div 
                    key={activeWork}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <h3 className="text-xl font-sans font-black uppercase tracking-tight">
                      {selectedWorks[activeWork].title}
                    </h3>
                    <p className="text-xs text-white/60 leading-relaxed font-light">
                      {selectedWorks[activeWork].desc}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="pt-8 border-t border-white/10">
                <a 
                  href="#contact" 
                  className="inline-flex items-center gap-2 text-[10px] font-mono tracking-widest uppercase hover:text-white/80 transition-colors border-b border-white/40 pb-1"
                >
                  Clone This System <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

          </div>

          {/* SECOND CUSTOM DIGITAL ART COMPONENT (Mobile Marketing & Custom Website Design) */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            whileHover={{ borderColor: "rgba(255, 255, 255, 0.3)" }}
            className="relative border border-white/10 overflow-hidden group mt-16 cursor-pointer"
          >
            {/* Scanner Laser Line effect on hover */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/80 to-transparent -translate-y-full group-hover:animate-[scan_2s_linear_infinite] z-20 pointer-events-none" />

            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] pointer-events-none z-10 opacity-30" />
            <div className="aspect-[21/9] w-full overflow-hidden">
              <img 
                src="https://d2xsxph8kpxj0f.cloudfront.net/113512631/annXbCmYXDzUvSSC3qTmWV/mobile-web-art-ecxiQD9mfdHBL5MBt5Liii.webp" 
                alt="Futuristic Mobile Web Custom Design Art" 
                className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col justify-end p-8 z-15">
              <span className="text-[9px] font-mono tracking-widest text-white/40 uppercase group-hover:text-white/80 transition-colors">MOBILE WEB PROTOCOL</span>
              <h4 className="text-lg font-bold uppercase tracking-wider mt-2 group-hover:text-white transition-colors">Custom Responsive Website Design & Mobile Marketing</h4>
            </div>
          </motion.div>

        </div>
      </section>

      {/* COMPARISON MATRIX SECTION - Local SEO Targeting Competitors */}
      <section className="py-32 bg-black/90 border-t border-white/10 relative z-20">
        <div className="container mx-auto px-6 md:px-12">
          <div className="space-y-4 max-w-xl mb-20">
            <span className="text-xs font-mono tracking-widest uppercase text-white/40">The Paradigm Shift</span>
            <h2 className="text-4xl md:text-6xl font-sans font-black uppercase tracking-tighter leading-none">
              PICHARDO VS TRADITIONAL
            </h2>
            <p className="text-sm text-white/60 leading-relaxed font-light">
              See how autonomous AI Systems Installation compares with the traditional agency model built on manual tasks and limited human capacity.
            </p>
          </div>

          <div className="border border-white/10 bg-black overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px] font-mono text-xs">
              <thead>
                <tr className="border-b border-white/10 text-white/40">
                  <th className="p-6 uppercase tracking-wider">CAPABILITY / PROTOCOL</th>
                  <th className="p-6 uppercase tracking-wider text-emerald-400">PICHARDO MARKETING (AI ENGINE)</th>
                  <th className="p-6 uppercase tracking-wider">TRADITIONAL FTL AGENCIES</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/70">
                <tr>
                  <td className="p-6 font-bold uppercase text-white">Execution Model</td>
                  <td className="p-6 text-emerald-400">Autonomous AI systems, neural bots, and API pipelines running 24/7.</td>
                  <td className="p-6">Manual labor, human agency hours, and repetitive tasks done by hand.</td>
                </tr>
                <tr>
                  <td className="p-6 font-bold uppercase text-white">Lead Generation</td>
                  <td className="p-6 text-emerald-400">Automated scrapers, real-time filters, and immediate conversational bot qualification.</td>
                  <td className="p-6">Cold calling, manual list buying, or generic contact forms that wait days for replies.</td>
                </tr>
                <tr>
                  <td className="p-6 font-bold uppercase text-white">Operational Latency</td>
                  <td className="p-6 text-emerald-400">Sub-second data processing, immediate lead sync, and instant responses.</td>
                  <td className="p-6">Weekly alignment meetings, manual reports, and slow client email feedback loops.</td>
                </tr>
                <tr>
                  <td className="p-6 font-bold uppercase text-white">Client Asset Access</td>
                  <td className="p-6 text-emerald-400">Completely open-source, ungated AI Vault with raw prompt files and system guides.</td>
                  <td className="p-6">Gated resources, proprietary secrets, and monthly retainer lock-ins.</td>
                </tr>
                <tr>
                  <td className="p-6 font-bold uppercase text-white">Scalability Limit</td>
                  <td className="p-6 text-emerald-400">Virtually infinite. Scaled via parallel computing power and automated pipelines.</td>
                  <td className="p-6">Highly restricted by employee count, human burnout, and overhead costs.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ABOUT US SECTION - Styled beautifully like Maverick */}
      <section id="about" className="py-32 bg-black/80 backdrop-blur-md border-t border-white/10 relative z-20">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-8 text-left">
              <div className="space-y-2">
                <p className="text-xs sm:text-sm font-mono tracking-widest text-emerald-400 uppercase">
                  AI SYSTEMS INSTALLATION & AUTOMATION
                </p>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-black uppercase tracking-tighter leading-none text-white">
                  HEY, I'M<br />ANGEL PICHARDO.
                </h2>
              </div>
              
              <div className="space-y-6 text-sm sm:text-base text-white/70 leading-relaxed font-light max-w-2xl">
                <p>
                  I make AI systems work for your business. I help founders and organizations install custom AI solutions and automation workflows to eliminate manual bottlenecks, maximize production, and scale client acquisition on autopilot—remotely.
                </p>
                <p>
                  Operating at the intersection of custom app building, workflow automation, and strategic digital consulting, my goal is to deliver continuous, machine-level gains for modern enterprises. Everything I know is right here in my AI Vault. All free.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-4">
                <button 
                  onClick={() => {
                    const element = document.getElementById("vault");
                    if (element) element.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="h-12 px-6 bg-white text-black font-bold tracking-widest uppercase text-xs hover:bg-white/90 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  EXPLORE FREE BLUEPRINTS <BookOpen className="h-4 w-4" />
                </button>
                
                {/* Social Connect Icons */}
                <div className="flex items-center gap-5 border-l border-white/10 pl-6 h-8">
                  <a href="https://www.instagram.com/askpichardo" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-white/40 hover:text-white transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>
                  </a>
                  <a href="https://www.youtube.com/@angelpichardoai" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="text-white/40 hover:text-white transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-youtube"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"></path><path d="m10 15 5-3-5-3z"></path></svg>
                  </a>
                  <a href="mailto:angel@pichardomarketing.com" aria-label="Email" className="text-white/40 hover:text-white transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column - Beautiful Rounded Profile Image with Shadow */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-sm aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-white/10 group">
                {/* Laser scanline overlay */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent -translate-y-full group-hover:animate-[scan_2s_linear_infinite] z-20 pointer-events-none" />
                
                <img 
                  src="/manus-storage/founder-cyber-angel_4a730f44.png" 
                  alt="Angel Pichardo Cyber Portrait" 
                  className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-6">
                  <div className="flex items-center justify-between font-mono text-[9px] tracking-widest text-white/40">
                    <span>SYSTEM_ARCHITECT_v1.0</span>
                    <span className="text-emerald-400 animate-pulse">● CORE ONLINE</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT SECTION - Semi-transparent background */}
      <section id="contact" className="py-32 bg-black/40 backdrop-blur-sm border-t border-white/10 relative z-20">
        <div className="container mx-auto px-6 md:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left Details */}
            <div className="lg:col-span-5 space-y-12">
              <div className="space-y-4">
                <span className="text-xs font-mono tracking-widest uppercase text-white/40">ESTABLISH LINK</span>
                <h2 className="text-4xl md:text-6xl font-sans font-black uppercase tracking-tighter leading-none">
                  BOOK AI AUDIT & CALL
                </h2>
                <p className="text-sm text-white/60 leading-relaxed max-w-sm pt-4">
                  Ready to eliminate manual bottlenecks? Submit your operational profile to schedule a free 1-on-1 AI audit and strategy consultation.
                </p>
              </div>

              <div className="space-y-6 font-mono text-xs text-white/60">
                <div className="flex items-center gap-4 border-b border-white/5 pb-4">
                  <Mail className="h-4 w-4 text-white/40" />
                  <a href="mailto:angel@pichardomarketing.com" className="hover:text-white transition-colors">angel@pichardomarketing.com</a>
                </div>
                <div className="flex items-center gap-4 border-b border-white/5 pb-4">
                  <Phone className="h-4 w-4 text-white/40" />
                  <a href="tel:+19542870746" className="text-white/40 hover:text-white transition-colors">+1 (954) 287-0746</a>
                </div>
                <div className="flex items-center gap-4 border-b border-white/5 pb-4">
                  <MapPin className="h-4 w-4 text-white/40" />
                  <span>Remote AI systems studio</span>
                </div>
                <div className="flex items-center gap-4 text-emerald-400 font-bold">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping shrink-0" />
                  <span>Remote delivery for ambitious businesses</span>
                </div>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7 border border-white/10 bg-black/80 p-8 md:p-12 relative overflow-hidden">
              {/* Tech corner accents */}
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/40" />
              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/40" />
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/40" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/40" />

              <form onSubmit={handleFormSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[9px] font-mono tracking-widest text-white/40 uppercase">YOUR NAME *</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:outline-none focus:border-white transition-colors text-white font-light"
                      placeholder="e.g. Jane Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-mono tracking-widest text-white/40 uppercase">EMAIL ADDRESS *</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:outline-none focus:border-white transition-colors text-white font-light"
                      placeholder="e.g. jane@company.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[9px] font-mono tracking-widest text-white/40 uppercase">PHONE NUMBER</label>
                    <input 
                      type="tel" 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:outline-none focus:border-white transition-colors text-white font-light"
                      placeholder="e.g. +1 (555) 000-0000"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-mono tracking-widest text-white/40 uppercase">CHOOSE SOLUTION NEEDED</label>
                    <select 
                      value={formData.needs}
                      onChange={(e) => setFormData({...formData, needs: e.target.value})}
                      className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:outline-none focus:border-white transition-colors text-white/60 font-light cursor-pointer"
                    >
                      <option value="all" className="bg-[#050505] text-white">Full System Integration (All Solutions)</option>
                      <option value="automation" className="bg-[#050505] text-white">Automate Your Business</option>
                      <option value="consulting" className="bg-[#050505] text-white">Small Business Consulting</option>
                      <option value="mobile" className="bg-[#050505] text-white">Mobile Marketing Solutions</option>
                      <option value="web" className="bg-[#050505] text-white">Website Design & Content</option>
                      <option value="branding" className="bg-[#050505] text-white">Social Media Branding</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] font-mono tracking-widest text-white/40 uppercase">OPERATIONAL MESSAGE</label>
                  <textarea 
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-transparent border border-white/20 p-4 text-sm focus:outline-none focus:border-white transition-colors text-white font-light resize-none"
                    placeholder="Describe your current manual bottlenecks..."
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full h-14 bg-white text-black font-bold tracking-widest uppercase text-xs hover:bg-white/90 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  BOOK AI AUDIT & CONSULTATION <ArrowUpRight className="h-4 w-4" />
                </button>
              </form>
            </div>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 bg-black border-t border-white/5 relative z-20 text-center font-mono text-[9px] tracking-widest text-white/30 uppercase">
        <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
          <span>© {new Date().getFullYear()} PICHARDOMARKETING. ALL RIGHTS RESERVED.</span>
          <span>REMOTE AI SYSTEMS STUDIO</span>
          <span>HYBRID INTEL PROTOCOL V1.0 ACTIVE</span>
        </div>
      </footer>

      {/* FUTURISTIC NEURAL CHAT OVERLAY */}
      <AnimatePresence>
        {chatOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/90 backdrop-blur-md">
            {/* Tech background matrix effect */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] pointer-events-none opacity-30" />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-3xl h-[85vh] max-h-[700px] border border-white/15 bg-[#050505] flex flex-col overflow-hidden shadow-2xl"
            >
              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-emerald-400 z-10" />
              <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-emerald-400 z-10" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-emerald-400 z-10" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-emerald-400 z-10" />

              {/* Chat Header */}
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 bg-black/50">
                <div className="flex items-center gap-3">
                  <div className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                  </div>
                  <div>
                    <h3 className="text-xs font-mono font-black uppercase tracking-widest text-white">
                      PICHARDO AI CONSULTANT PORTAL
                    </h3>
                    <p className="text-[8px] font-mono text-white/40 uppercase tracking-widest">
                      AI CONSULTATION ACTIVE // AUTOMATED BOOKING CORE
                    </p>
                  </div>
                </div>
                
                <button 
                  onClick={() => {
                    setChatOpen(false);
                    // Reset chat
                    setChatStep(0);
                    setChatMessages([
                      {
                        sender: "bot",
                        text: "NEURAL INTERFACE CONNECTED. I am Angel's AI integration core. Before I sync you with Angel, I need to diagnose your current systems.",
                        timestamp: new Date().toLocaleTimeString("en-US", { hour12: false })
                      },
                      {
                        sender: "bot",
                        text: "First, what is your name or company name?",
                        timestamp: new Date().toLocaleTimeString("en-US", { hour12: false })
                      }
                    ]);
                  }}
                  className="h-8 w-8 border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors text-white/60 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Chat Messages Area */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-white/10">
                {chatMessages.map((msg, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex items-start gap-4 ${msg.sender === "user" ? "flex-row-reverse" : ""}`}
                  >
                    {/* Avatar */}
                    <div className={`h-8 w-8 border flex items-center justify-center text-xs font-mono shrink-0 ${
                      msg.sender === "user" 
                        ? "border-white/20 bg-white/5 text-white" 
                        : "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                    }`}>
                      {msg.sender === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                    </div>

                    {/* Message Body */}
                    <div className="space-y-1 max-w-[80%]">
                      <div className={`flex items-center gap-3 text-[9px] font-mono text-white/30 uppercase ${
                        msg.sender === "user" ? "justify-end" : ""
                      }`}>
                        <span>{msg.sender === "user" ? "PROSPECT_NODE" : "ANGEL_AI_CORE"}</span>
                        <span>●</span>
                        <span>{msg.timestamp}</span>
                      </div>
                      
                      <div className={`p-4 border text-xs sm:text-sm leading-relaxed font-light ${
                        msg.sender === "user" 
                          ? "border-white/10 bg-white/5 text-white text-right" 
                          : "border-emerald-500/10 bg-emerald-950/10 text-emerald-200"
                      }`}>
                        {msg.text}

                        {/* Custom Interactive Calendar inside chat */}
                        {msg.isCalendar && (
                          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                            {["Tomorrow, 10:00 AM EST", "Tomorrow, 2:00 PM EST", "Friday, 11:00 AM EST", "Friday, 4:00 PM EST"].map((slot) => (
                              <button
                                key={slot}
                                onClick={() => handleBookSlot(slot)}
                                className="h-10 border border-emerald-500/30 bg-emerald-500/5 hover:bg-emerald-500/20 text-emerald-400 font-mono text-[10px] uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2"
                              >
                                <Calendar className="h-3 w-3" /> {slot}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Chat Input Area */}
              <div className="border-t border-white/10 p-4 bg-black/50">
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="flex gap-3"
                >
                  <input 
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    disabled={chatStep >= 2}
                    placeholder={
                      chatStep >= 2 
                        ? "CHAT LOCKED // SLOT SELECTED" 
                        : "TYPE PROTOCOL SIGNAL..."
                    }
                    className="flex-1 bg-white/5 border border-white/10 px-4 py-3 text-xs font-mono tracking-widest uppercase focus:outline-none focus:border-emerald-500/40 text-white disabled:opacity-50"
                  />
                  <button 
                    type="submit"
                    disabled={chatStep >= 2}
                    className="h-10 w-10 border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 flex items-center justify-center hover:bg-emerald-500/20 transition-colors disabled:opacity-50"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
