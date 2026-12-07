(function () {
      const AVATAR_CARTOON = "assets/ponvasanth-cartoon.png";
      const AVATAR_PHOTO = "assets/ponvasanth-photo.jpg";

      const PROJECTS = [
        {
          id: "spt",
          title: "Smart Placement Preparation Tracker (SPT)",
          tier: "featured",
          meta: "Jan 2026 – Feb 2026",
          categories: ["genai", "fullstack"],
          pitch: "Full-stack serverless Single Page Application for campus placement prep with 9 integrated modules — quiz engine, real-time AI-scored video mock interviews, OCR-enabled ATS resume analyzer, and weighted readiness analytics.",
          stack: "HTML5, CSS3, JavaScript ES6+, Firebase, Chart.js, Tesseract.js",
          github: "https://github.com/VasanthTokens",
          bullets: [
            "Engineered a full-stack Single Page Application for campus placement preparation featuring 9 integrated modules including a quiz engine, AI-scored mock interviews, an ATS resume analyzer, and an analytics dashboard.",
            "Built a real-time video interview scoring system using MediaRecorder API and Web Speech API, automating assessment across 4 dimensions (completion, content quality, speech quality, timing) with AI-generated feedback.",
            "Developed a dual-mode resume analyzer with Tesseract.js OCR support, 7-category ATS compatibility scoring, and regex-based contact validation — processing resumes from text, file, and image inputs.",
            "Designed a Chart.js analytics dashboard computing a weighted readiness score from quiz performance, topic completion, interview rounds, and resume quality, with streak tracking and an 8-badge achievement system.",
            "Architected a serverless, zero-backend application using Firebase Authentication (Google OAuth + email/password) and localStorage for data persistence across 14 namespaced keys.",
            "Delivered a responsive glassmorphism UI compatible across Chrome, Firefox, Edge, and Safari; deployable to GitHub Pages, Netlify, or Vercel with no build step."
          ]
        },
        {
          id: "kural-seyali",
          title: "Kural Seyali — WhatsApp Voice-to-Job-Card Converter",
          tier: "featured",
          meta: "Full Stack · Multimodal AI",
          badge: "4th Place · DataHack 2026",
          categories: ["genai", "fullstack"],
          pitch: "Converts a customer's WhatsApp voice note in any Indian language into a structured bilingual (Tamil + English) job card for electricians and plumbers via a single multimodal Gemini call, Google Sheets persistence, Tamil TTS voice replies, and a live React dashboard.",
          stack: "Node.js, Express, React, Twilio API, Google Gemini API, Google Sheets API, Google TTS",
          github: "https://github.com/VasanthTokens",
          bullets: [
            "Built a full-stack system that converts a customer's WhatsApp voice note in any Indian language into a structured, bilingual (Tamil + English) job card for small service providers (electricians, plumbers), using Twilio webhooks and a single multimodal Gemini API call for transcription plus field extraction.",
            "Designed an idempotent pipeline (deduped by WhatsApp MessageSid) that writes each job to Google Sheets, auto-replies on WhatsApp with a bilingual card, and sends a spoken Tamil voice-note summary via Google TTS.",
            "Developed a live React dashboard polling the backend every 5s, allowing status updates (In Progress/Done) that automatically trigger bilingual WhatsApp notifications back to the customer.",
            "Implemented schema validation on all AI-extracted output to fail loudly on malformed responses rather than silently corrupting job data."
          ]
        },
        {
          id: "kai-voss",
          title: "Autonomous AI Creator — Kai Voss",
          tier: "featured",
          meta: "ViCodathon 2026",
          badge: "Built in 48h · ViCodathon 2026",
          categories: ["genai", "fullstack"],
          pitch: "Self-scheduling autonomous AI content agent that discovers stories from live Hacker News and arXiv feeds, applies persona-driven editorial judgment with a 0–100 conviction score, and runs at zero cost via a 3-tier LLM fallback.",
          stack: "Node.js, Express, Claude API, Groq API, HN/arXiv APIs",
          github: "https://github.com/VasanthTokens",
          bullets: [
            "Built a fully autonomous AI content agent that discovers topics from live Hacker News and arXiv feeds, applies editorial judgment against a fixed persona's standards, and publishes only stories that clear a defined bar — with a stated rationale for every accept/reject decision.",
            "Engineered a keyword-and-context scoring system with an AI-context anchor-word check (regex word-boundary matching) to eliminate false-positive topic matches, plus a normalized 0-100 'conviction' score surfaced across the API and a dark-themed dashboard.",
            "Implemented persona-driven generation that selects and weaves in a relevant standing opinion only when genuinely applicable, backed by a 3-tier LLM provider fallback (Anthropic → Groq free tier → rule-based) so the system runs at zero cost with no API keys.",
            "Built self-rescheduling autonomous operation with JSON-file memory for topic deduplication, requiring zero human input after a single initialization call."
          ]
        },
        {
          id: "smart-junction",
          title: "Smart Junction Digital Twin — AI-Predictive Traffic Control",
          tier: "featured",
          meta: "In Progress — SIH 2026",
          badge: "94.74% accuracy · Closed-loop TraCI",
          categories: ["genai", "inprogress"],
          pitch: "Live, controllable digital twin of Chennai's T Nagar junction (Burkit Road / Thanikachalam Road) using SUMO, OpenStreetMap, and a RandomForestClassifier that predicts congestion early and automatically extends green-light phases.",
          stack: "Python, SUMO, TraCI, scikit-learn (RandomForestClassifier), FastAPI, WebSocket, Leaflet",
          github: "https://github.com/VasanthTokens",
          bullets: [
            "Building a live, controllable digital twin of a real high-congestion junction (Burkit Road/Thanikachalam Road, T Nagar, Chennai) using SUMO and real OpenStreetMap road data, driven in real time via Python's TraCI control interface rather than a static playback simulation.",
            "Training a RandomForestClassifier (94.74% accuracy) on live simulation data to predict traffic congestion several steps before it fully forms, based on real-time vehicle count and speed.",
            "Implementing closed-loop automatic response — on predicted congestion, the system extends the relevant traffic signal's green-light duration live within the simulation, with no human input.",
            "Developing a real-time web dashboard (FastAPI + WebSocket + Leaflet map) displaying live vehicle count, speed, congestion status, and AI predictions, with a road-closure trigger for testing what-if scenarios."
          ]
        },
        {
          id: "longplay",
          title: "Longplay — Peer-to-Peer Watch Party for Long-Distance Viewing",
          tier: "featured",
          meta: "In Progress",
          categories: ["fullstack", "inprogress"],
          pitch: "Serverless browser-based watch party that streams a user's local video file directly to peers over WebRTC with zero server uploads, PeerJS star-topology signaling, bidirectional playback sync, and YouTube playback.",
          stack: "HTML/CSS/JavaScript, WebRTC, PeerJS, YouTube IFrame Player API, YouTube Data API v3",
          github: "https://github.com/VasanthTokens",
          bullets: [
            "Building a serverless, browser-based watch-party platform that streams a user's local video file live to other participants over a direct WebRTC connection, with no upload step and no video data touching a server.",
            "Designing a star-topology signaling layer with PeerJS supporting multiple simultaneous participants per room code, with automatic reconnection and exponential retry logic for signaling race conditions.",
            "Implementing bidirectional playback sync over WebRTC data channels so play/pause/seek actions from any participant update every other participant's player in real time, for both local video and embedded YouTube playback.",
            "Integrating YouTube search and inline playback via a per-user API key model to stay fully serverless while avoiding shared rate-limit exhaustion across users.",
            "Diagnosed and resolved cross-device streaming issues (autoplay-policy audio blocking, encoder bitrate throttling, third-party API script-load race conditions) via root-cause browser console diagnostics."
          ]
        },
        {
          id: "cringe-stripper",
          title: "CR'inge Stripper — Image Metadata & C2PA Cleaner",
          tier: "smaller",
          meta: "Client-side Tool",
          categories: ["fullstack"],
          pitch: "100% in-browser tool that strips hidden AI-generation tags, C2PA Content Credentials, EXIF data, and editing history via canvas redrawing, with a built-in watermark cropper and JSZip batch export.",
          stack: "React, TypeScript, Vite, Tailwind CSS, JSZip",
          github: "https://github.com/VasanthTokens",
          bullets: [
            "Built a fully client-side web tool that strips hidden AI-generation tags, C2PA Content Credentials, EXIF data, and editing history from images entirely in-browser, with no server upload.",
            "Implemented canvas-based image redrawing to produce clean output files stripped of tracking metadata, plus a built-in crop tool for removing burned-in watermarks.",
            "Added batch processing with JSZip to clean and download multiple images at once as a single compressed archive."
          ]
        },
        {
          id: "hostelfetch",
          title: "HostelFetch — Wi-Fi Auto-Downloader for YouTube",
          tier: "smaller",
          meta: "Android · v1.0",
          categories: ["android"],
          pitch: "Native Kotlin Android app built for college hostels that monitors YouTube channels in the background and automatically downloads new uploads on Wi-Fi (including metered phone hotspots) straight to the phone's gallery.",
          stack: "Kotlin, Android, WorkManager, ConnectivityManager, MediaStore, yt-dlp (youtubedl-android), FFmpeg",
          github: "https://github.com/VasanthTokens/HostelFetch",
          bullets: [
            "Built a native Kotlin Android app (HostelFetch v1.0) using WorkManager to run hourly background checks across multiple YouTube channels and auto-download new uploads when connected to Wi-Fi, with 'start from now' onboarding to skip older videos.",
            "Engineered a custom ConnectivityManager check instead of standard unmetered-only constraints so downloads work on both college Wi-Fi and metered phone hotspots while strictly blocking mobile data.",
            "Integrated youtubedl-android (yt-dlp) and FFmpeg with automatic over-Wi-Fi self-updates, saving videos to Movies/YTWatcher via MediaStore, persisting channel and download history in SharedPreferences (JSON), and sending completion notifications.",
            "Added bot-check mitigation that detects YouTube's 'Sign in to confirm you\'re not a bot' errors, backs off for 2 hours, retries via an alternate method, and surfaces a clear status message."
          ]
        },
        {
          id: "crisis-command",
          title: "Crisis Command — Multi-Agent Emergency Response",
          tier: "featured",
          meta: "24 Degree Shift · Christ University",
          badge: "Built for 24 Degree Shift Hackathon (Gateways Student & Christ University)",
          categories: ["genai", "fullstack"],
          pitch: "Multi-agent emergency response coordination system built for the 24 Degree Shift hackathon conducted by Gateways Student and Christ University.",
          stack: "Multi-Agent AI, Python, FastAPI, React",
          github: "https://github.com/VasanthTokens",
          bullets: [
            "Designed a multi-agent emergency response workflow for triaging incidents, coordinating responders, and surfacing real-time operational decisions.",
            "Built for the 24 Degree Shift hackathon organized by Gateways Student and Christ University."
          ]
        },
        {
          id: "shopledger-codex",
          title: "ShopLedger Legacy — Codex Workshop Submission",
          tier: "smaller",
          meta: "Codex × GeeksforGeeks",
          categories: ["fullstack"],
          pitch: "Updated and debugged an unfamiliar legacy Node.js/Express shop-orders & ERP codebase during the OpenAI Codex × GeeksforGeeks workshop.",
          stack: "JavaScript, Node.js, Express, HTML5, CSS3",
          github: "https://github.com/VasanthTokens/shopledger-legacy-workshop",
          bullets: [
            "Participated in the Codex workshop inaugurated with OpenAI Codex and GeeksforGeeks, working on a legacy Node.js/Express shop-orders application.",
            "Navigated and updated existing codebase modules across server.js, routes, lib, data, and public POS/invoice views."
          ]
        },
        {
          id: "bloodlink-foodbridge",
          title: "BloodLink & FoodBridge — Prompt Battle Landing Pages",
          tier: "smaller",
          meta: "OSCode · Nov 2026",
          categories: ["genai", "fullstack"],
          pitch: "Rapidly shipped BloodLink (OSCode AI Prompt Battle 2.0) and FoodBridge (built in 5 hours for OSCode AI Prompt Battle).",
          stack: "HTML5, CSS3, JavaScript, AI Prompt Engineering",
          github: "https://github.com/VasanthTokens",
          bullets: [
            "Built the BloodLink landing page during OSCode AI Prompt Battle 2.0 (15 Nov 2026, CommunityX by OSCode).",
            "Designed and shipped the FoodBridge landing page in just 5 hours during the OSCode AI Prompt Battle."
          ]
        }
      ];

      const CERTIFICATIONS = [
        { date: "Nov 2026", title: "AI Prompt Battle 2.0 — Participation", issuer: "CommunityX by OSCode", credentialId: null },
        { date: "Sep 2026", title: "Drone Programming Technology Training Workshop", issuer: "Bishop Heber College", credentialId: null },
        { date: "2026", title: "DECODE SIH 2026 — Participation", issuer: "OSCode", credentialId: null },
        { date: "May 2026", title: "Introduction to Image Generation", issuer: "Google", credentialId: "24347972" },
        { date: "May 2026", title: "Introduction to Subagents", issuer: "Anthropic", credentialId: "obbh78jm7xbd" },
        { date: "May 2026", title: "AI Capabilities and Limitations", issuer: "Anthropic", credentialId: "ug53ykvr2uxo" },
        { date: "May 2026", title: "Claude 101", issuer: "Anthropic", credentialId: "r5vpbrebujq8" },
        { date: "May 2026", title: "WhatsApp API Expert", issuer: "Wati", credentialId: "6565e67ddf50a85b8d0536c6" },
        { date: "Apr 2026", title: "Introduction to Generative AI", issuer: "Udacity", credentialId: null },
        { date: "2026", title: "Generative AI Mastermind", issuer: "Outskill", credentialId: null }
      ];

      const state = {
        activeView: "home",
        activeFilter: "all",
        expandedIds: new Set(),
        avatarMode: "cartoon",
        terminalOpen: false,
        keyBuffer: ""
      };

      const viewHome = document.getElementById("view-home");
      const viewAi = document.getElementById("view-ai");
      const featuredList = document.getElementById("featured-projects-list");
      const smallerWrapper = document.getElementById("smaller-things-wrapper");
      const smallerList = document.getElementById("smaller-projects-list");
      const certList = document.getElementById("certifications-list");
      const toggleAllBtn = document.getElementById("toggle-all-details-btn");
      const heroAvatarImg = document.getElementById("hero-avatar-img");
      const avatarSwitchBtn = document.getElementById("avatar-switch-btn");
      const avatarLabelBtn = document.getElementById("avatar-label-btn");
      const terminalModal = document.getElementById("terminal-modal");
      const terminalOutput = document.getElementById("terminal-output");
      const terminalInput = document.getElementById("terminal-input");
      const terminalForm = document.getElementById("terminal-form");
      const toastEl = document.getElementById("toast");

      let toastTimer = null;

      function showToast(msg) {
        toastEl.textContent = msg;
        toastEl.classList.add("toast-enter");
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          toastEl.classList.remove("toast-enter");
        }, 2200);
      }

      function copyText(text, label) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => {
            showToast(label || "Copied to clipboard");
          }).catch(() => fallbackCopy(text, label));
        } else {
          fallbackCopy(text, label);
        }
      }

      function fallbackCopy(text, label) {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand("copy");
          showToast(label || "Copied to clipboard");
        } catch (err) {
          showToast("Copy not supported in this browser");
        }
        document.body.removeChild(ta);
      }

      function toggleAvatar() {
        state.avatarMode = state.avatarMode === "cartoon" ? "photo" : "cartoon";
        if (state.avatarMode === "photo") {
          heroAvatarImg.src = AVATAR_PHOTO;
          avatarLabelBtn.textContent = "[switch to cartoon]";
        } else {
          heroAvatarImg.src = AVATAR_CARTOON;
          avatarLabelBtn.textContent = "[switch to photo]";
        }
      }

      function setView(viewName, scrollTargetId) {
        state.activeView = viewName;
        if (viewName === "ai") {
          viewHome.classList.add("hidden");
          viewAi.classList.remove("hidden");
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          viewAi.classList.add("hidden");
          viewHome.classList.remove("hidden");
          if (scrollTargetId) {
            const target = document.getElementById(scrollTargetId);
            if (target) {
              target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }
        document.querySelectorAll("[data-nav]").forEach((btn) => {
          btn.classList.toggle("active", btn.getAttribute("data-nav") === viewName);
        });
      }

      function escapeHtml(str) {
        return str
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
      }

      function getFilteredProjects() {
        if (state.activeFilter === "all") return PROJECTS;
        return PROJECTS.filter((p) => p.categories.includes(state.activeFilter));
      }

      function renderProjects() {
        const filtered = getFilteredProjects();
        const featured = state.activeFilter === "all"
          ? filtered.filter((p) => p.tier === "featured")
          : filtered;
        const smaller = state.activeFilter === "all"
          ? filtered.filter((p) => p.tier === "smaller")
          : [];

        featuredList.innerHTML = featured.map((p) => {
          const isOpen = state.expandedIds.has(p.id);
          return `
            <article class="space-y-2.5 group">
              <div class="flex flex-wrap items-baseline justify-between gap-2">
                <div class="flex flex-wrap items-baseline gap-2.5">
                  <h3 class="text-[15px] sm:text-base font-medium text-primary">${escapeHtml(p.title)}</h3>
                  ${p.meta ? `<span class="font-mono-code text-xs text-muted">${escapeHtml(p.meta)}</span>` : ""}
                </div>
                <div class="flex items-center gap-3 font-mono-code text-xs">
                  <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="text-secondary hover:text-accent transition-colors">code</a>
                  <button type="button" data-toggle-project="${p.id}" class="text-secondary hover:text-primary transition-colors">
                    ${isOpen ? "hide details ↑" : `details (${p.bullets.length}) ↓`}
                  </button>
                </div>
              </div>

              <p class="text-sm text-secondary leading-relaxed">${escapeHtml(p.pitch)}</p>

              ${p.badge ? `<div class="font-mono-code text-xs text-accent-ink">${escapeHtml(p.badge)}</div>` : ""}

              ${isOpen ? `
                <ul class="surface-card rounded-md p-3.5 sm:p-4 space-y-2 text-[13.5px] text-secondary leading-relaxed mt-2">
                  ${p.bullets.map((b) => `
                    <li class="flex gap-2.5">
                      <span class="font-mono-code text-accent select-none">›</span>
                      <span>${escapeHtml(b)}</span>
                    </li>
                  `).join("")}
                </ul>
              ` : ""}

              <div class="font-mono-code text-xs text-muted">${escapeHtml(p.stack)}</div>
            </article>
          `;
        }).join("");

        if (smaller.length > 0) {
          smallerWrapper.classList.remove("hidden");
          smallerList.innerHTML = smaller.map((p) => {
            const isOpen = state.expandedIds.has(p.id);
            return `
              <article class="space-y-2">
                <div class="flex flex-wrap items-baseline justify-between gap-2">
                  <div class="text-sm text-secondary">
                    <span class="font-medium text-primary">${escapeHtml(p.title)}</span>
                    <span class="text-muted mx-1.5">—</span>
                    <span>${escapeHtml(p.pitch)}</span>
                  </div>
                </div>
                <div class="flex flex-wrap items-center justify-between gap-2 font-mono-code text-xs">
                  <span class="text-muted">${escapeHtml(p.stack)}</span>
                  <div class="flex items-center gap-3">
                    <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="text-secondary hover:text-accent transition-colors">code</a>
                    <button type="button" data-toggle-project="${p.id}" class="text-secondary hover:text-primary transition-colors">
                      ${isOpen ? "hide details ↑" : `details (${p.bullets.length}) ↓`}
                    </button>
                  </div>
                </div>
                ${isOpen ? `
                  <ul class="surface-card rounded-md p-3.5 space-y-2 text-[13.5px] text-secondary leading-relaxed">
                    ${p.bullets.map((b) => `
                      <li class="flex gap-2.5">
                        <span class="font-mono-code text-accent select-none">›</span>
                        <span>${escapeHtml(b)}</span>
                      </li>
                    `).join("")}
                  </ul>
                ` : ""}
              </article>
            `;
          }).join("");
        } else {
          smallerWrapper.classList.add("hidden");
        }

        const allVisibleExpanded = filtered.length > 0 && filtered.every((p) => state.expandedIds.has(p.id));
        toggleAllBtn.textContent = allVisibleExpanded ? "collapse all" : "expand all";
      }

      function renderCertifications() {
        certList.innerHTML = CERTIFICATIONS.map((c) => `
          <li class="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-4" style="border-color: var(--border);">
            <div class="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
              <span class="font-mono-code text-xs text-muted w-16 shrink-0">${escapeHtml(c.date)}</span>
              <span class="text-sm text-primary font-medium">${escapeHtml(c.title)}</span>
              <span class="font-mono-code text-xs text-secondary">${escapeHtml(c.issuer)}</span>
            </div>
            ${c.credentialId ? `
              <button type="button" data-copy-cred="${escapeHtml(c.credentialId)}" class="font-mono-code text-[11px] text-muted hover:text-accent transition-colors text-left sm:text-right shrink-0" title="Click to copy Credential ID">
                ID: ${escapeHtml(c.credentialId)}
              </button>
            ` : `<span class="font-mono-code text-[11px] text-muted shrink-0">verified</span>`}
          </li>
        `).join("");
      }

      // Interactive Terminal
      function appendTerminalLine(html) {
        const div = document.createElement("div");
        div.innerHTML = html;
        terminalOutput.appendChild(div);
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
      }

      function openTerminal(initialCmd) {
        state.terminalOpen = true;
        terminalModal.classList.remove("hidden");
        if (terminalOutput.children.length === 0) {
          appendTerminalLine(`<span class="text-emerald-400">ponvasanth.sh</span> <span class="text-zinc-500">— interactive resume shell</span>`);
          runTerminalCommand(initialCmd || "help", false);
        } else if (initialCmd) {
          runTerminalCommand(initialCmd, true);
        }
        setTimeout(() => terminalInput.focus(), 20);
      }

      function closeTerminal() {
        state.terminalOpen = false;
        terminalModal.classList.add("hidden");
      }

      function runTerminalCommand(raw, echo) {
        const cmd = raw.trim().toLowerCase();
        if (!cmd) return;
        if (echo) {
          appendTerminalLine(`<span class="text-emerald-400">~/ponvasanth $</span> <span class="text-zinc-100">${escapeHtml(raw.trim())}</span>`);
        }

        if (cmd === "help") {
          appendTerminalLine(`
            <div class="text-zinc-300 space-y-1 pl-2 border-l border-zinc-800">
              <div><span class="text-emerald-400">whoami</span>       — role, focus areas &amp; summary</div>
              <div><span class="text-emerald-400">now</span>          — current projects &amp; M.Sc. focus</div>
              <div><span class="text-emerald-400">projects</span>     — list all 10 shipped &amp; active builds</div>
              <div><span class="text-emerald-400">skills</span>       — GenAI, Salesforce, Data Analytics, Languages</div>
              <div><span class="text-emerald-400">education</span>    — academic background &amp; scholarships</div>
              <div><span class="text-emerald-400">hackathons</span>   — DataHack (4th), Gnani.ai, 24° Shift, iQOO, OSCode...</div>
              <div><span class="text-emerald-400">certs</span>        — 10 certifications &amp; workshops</div>
              <div><span class="text-emerald-400">awards</span>       — Trust Pay, Bug Squeezers, University Tennis</div>
              <div><span class="text-emerald-400">contact</span>      — email, phone, GitHub &amp; LinkedIn</div>
              <div><span class="text-emerald-400">ai</span>           — open "How I use AI" page</div>
              <div><span class="text-emerald-400">clear</span> / <span class="text-emerald-400">exit</span> — clear output or close terminal</div>
            </div>
          `);
        } else if (cmd === "whoami") {
          appendTerminalLine(`<div class="text-zinc-300">Ponvasanth S — Gen AI, Agentic AI &amp; Advanced RAG Developer.<br/>M.Sc. Data Science (Bishop Heber College) &amp; B.Sc. IT graduate (CGPA 7.7).<br/>Seeking high-leverage roles/internships in GenAI, Automation, Salesforce, or Data Analytics.</div>`);
        } else if (cmd === "now") {
          appendTerminalLine(`<div class="text-zinc-300">• Smart Junction Digital Twin (SIH 2026) — SUMO + TraCI + RandomForestClassifier (94.74% accuracy)<br/>• Longplay — serverless WebRTC + PeerJS peer-to-peer watch party<br/>• M.Sc. Data Science at Bishop Heber College (Tiruchirappalli, NAAC A++, NIRF 46)</div>`);
        } else if (cmd === "projects" || cmd === "ls" || cmd === "ls work") {
          appendTerminalLine(`<div class="text-zinc-300 space-y-1">${PROJECTS.map((p, i) => `<div><span class="text-emerald-400">0${i + 1}.</span> ${escapeHtml(p.title)} <span class="text-zinc-500">[${escapeHtml(p.meta)}]</span></div>`).join("")}</div>`);
        } else if (cmd === "skills") {
          appendTerminalLine(`<div class="text-zinc-300">• GenAI &amp; Agents: Prompt Engineering, RAG (ChromaDB/Pinecone), LangGraph / CrewAI<br/>• Salesforce Admin: CRM Objects, Profiles, Roles, Permission Sets, Workflows, Validation Rules, Reports &amp; Dashboards<br/>• Data Analytics: Cleaning, EDA, Visualization, Dashboards, Stats, Excel (VLOOKUP, Pivot Tables)<br/>• Languages: Python, Java (Basic), JavaScript, TypeScript, HTML5, CSS3</div>`);
        } else if (cmd === "education") {
          appendTerminalLine(`<div class="text-zinc-300">• 2026–2028 (Exp.): M.Sc. Data Science — Bishop Heber College (NAAC A++, NIRF Rank 46)<br/>• 2023–2026: B.Sc. IT — Sadakathullah Appa College (CGPA: 7.7 | Merit Scholarship)<br/>• 2023: Class XII TN State Board (78% | Scholarship)<br/>• 2021: Class X TN State Board</div>`);
        } else if (cmd === "hackathons") {
          appendTerminalLine(`<div class="text-zinc-300">• ViCodathon 2026 (AB Talks) — built Kai Voss in 48h<br/>• DECODE SIH 2026 (OSCode + Google for Developers, MLH, n8n, Render, Tavily)<br/>• Heber Hackathon 2026–27 — Team 'Hasta la Data Siempre!' (Aug 2026)<br/>• Go Healthy with Taiwan 2026 — healthcare-innovation proposal submitted</div>`);
        } else if (cmd === "certs" || cmd === "certifications") {
          appendTerminalLine(`<div class="text-zinc-300 space-y-0.5">${CERTIFICATIONS.map((c) => `<div>• ${escapeHtml(c.title)} — ${escapeHtml(c.issuer)} (${escapeHtml(c.date)})${c.credentialId ? ` <span class="text-zinc-500">ID:${escapeHtml(c.credentialId)}</span>` : ""}</div>`).join("")}</div>`);
        } else if (cmd === "awards" || cmd === "offline") {
          appendTerminalLine(`<div class="text-zinc-300">• 'Trust Pay' startup idea — Intra-College Start-Up Idea Competition (IIC, Sadakathullah Appa College)<br/>• 'Bug Squeezers' — State Level Inter-Collegiate Tech Meet ICAPO-2023 (St. Xavier's College)<br/>• District, state, and university-level Tennis player</div>`);
        } else if (cmd === "contact") {
          appendTerminalLine(`<div class="text-zinc-300">Email:    vasann2005@gmail.com<br/>Phone:    +91-7305842161<br/>Location: Chennai, Tamil Nadu<br/>GitHub:   github.com/VasanthTokens<br/>LinkedIn: linkedin.com/in/vasanth-s-2708v</div>`);
        } else if (cmd === "ai") {
          closeTerminal();
          setView("ai");
        } else if (cmd === "clear") {
          terminalOutput.innerHTML = "";
        } else if (cmd === "exit" || cmd === "quit") {
          closeTerminal();
        } else {
          appendTerminalLine(`<div class="text-amber-400">command not found: ${escapeHtml(cmd)}. Type <span class="text-emerald-400">help</span> for available commands.</div>`);
        }
      }

      // Event Listeners
      document.getElementById("brand-home-btn").addEventListener("click", () => setView("home"));
      document.getElementById("back-home-btn").addEventListener("click", () => setView("home"));
      document.getElementById("footer-ai-btn").addEventListener("click", () => setView("ai"));
      document.getElementById("jump-work-btn").addEventListener("click", () => setView("home", "work"));
      document.getElementById("copy-email-hero-btn").addEventListener("click", () => copyText("vasann2005@gmail.com", "Copied vasann2005@gmail.com"));
      document.getElementById("copy-phone-footer-btn").addEventListener("click", () => copyText("+91-7305842161", "Copied +91-7305842161"));
      document.getElementById("open-terminal-btn").addEventListener("click", () => openTerminal("help"));
      document.getElementById("close-terminal-btn").addEventListener("click", closeTerminal);
      avatarSwitchBtn.addEventListener("click", toggleAvatar);
      avatarLabelBtn.addEventListener("click", toggleAvatar);

      terminalModal.addEventListener("click", (e) => {
        if (e.target === terminalModal) closeTerminal();
      });

      terminalForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const val = terminalInput.value;
        terminalInput.value = "";
        runTerminalCommand(val, true);
      });

      document.querySelectorAll("[data-nav]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = btn.getAttribute("data-nav");
          if (target === "ai") {
            setView("ai");
          } else {
            setView("home", target);
          }
        });
      });

      document.querySelectorAll("[data-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.activeFilter = btn.getAttribute("data-filter");
          document.querySelectorAll("[data-filter]").forEach((b) => {
            b.classList.toggle("active", b === btn);
          });
          renderProjects();
        });
      });

      toggleAllBtn.addEventListener("click", () => {
        const filtered = getFilteredProjects();
        const allOpen = filtered.every((p) => state.expandedIds.has(p.id));
        if (allOpen) {
          filtered.forEach((p) => state.expandedIds.delete(p.id));
        } else {
          filtered.forEach((p) => state.expandedIds.add(p.id));
        }
        renderProjects();
      });

      document.getElementById("work").addEventListener("click", (e) => {
        const btn = e.target.closest("[data-toggle-project]");
        if (!btn) return;
        const id = btn.getAttribute("data-toggle-project");
        if (state.expandedIds.has(id)) {
          state.expandedIds.delete(id);
        } else {
          state.expandedIds.add(id);
        }
        renderProjects();
      });

      certList.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-copy-cred]");
        if (!btn) return;
        const credId = btn.getAttribute("data-copy-cred");
        copyText(credId, "Copied Credential ID: " + credId);
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && state.terminalOpen) {
          closeTerminal();
          return;
        }
        const tag = (document.activeElement && document.activeElement.tagName) || "";
        if (tag === "INPUT" || tag === "TEXTAREA" || state.terminalOpen) return;
        if (e.metaKey || e.ctrlKey || e.altKey) return;

        if (e.key === "/") {
          e.preventDefault();
          openTerminal("help");
          return;
        }

        if (e.key.length === 1) {
          state.keyBuffer = (state.keyBuffer + e.key.toLowerCase()).slice(-8);
          if (state.keyBuffer.endsWith("help")) {
            state.keyBuffer = "";
            openTerminal("help");
          }
        }
      });

      renderProjects();
      renderCertifications();
    })();
