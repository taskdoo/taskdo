/**
 * TASKDO Blog Data & Interactive Reader
 * 10 curated articles covering TASKDO's mission, services, student earning,
 * family support, safety boundaries, and real-world impact.
 */
const TASKDO_BLOG_POSTS = [
  {
    id: "what-is-taskdo",
    category: "Our Mission",
    tone: "blue",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Couple_walking_%2816267925833%29.jpg/960px-Couple_walking_%2816267925833%29.jpg",
    alt: "A college student and a neighbour enjoying a friendly walk together in a sunny park.",
    title: "What Is TASKDO? Everyday Help, Built on Trust & Kindness",
    excerpt:
      "Discover how TASKDO connects verified 18+ college students with families, elders, and individuals across India for calm, reliable everyday support.",
    readTime: "4 min read",
    date: "Jan 2027",
    featured: true,
    content: [
      "Modern life keeps families busier than ever. Working parents juggle deadlines, students balance lectures, and elders often live miles away from their children — needing just a little friendly, everyday help nearby.",
      "TASKDO is a neighbourhood support platform designed to bridge that gap. We connect households with verified college students aged 18 and older for practical, non-medical assistance: groceries, smartphone guidance, morning walks, study support, hobbies, and warm companionship.",
      "### What makes TASKDO different?",
      "- **People-first matching:** Every visit is shaped around what the person actually wants to do that day.",
      "- **Strict 18+ student verification:** Only college students aged 18+ will participate after planned ID and college checks.",
      "- **Clear boundaries from day one:** Everyday, non-medical support agreed upon in advance — see our FAQ and Privacy Notice for full guidelines.",
      "- **Transparent visit flow:** Both sides confirm arrival and visit completion, keeping families informed and at ease.",
      "Whether you're a family looking for dependable company for a loved one or a student ready to make your free hours meaningful, TASKDO makes everyday kindness simple and local."
    ],
    ctaText: "Explore Our Story",
    ctaHref: "about.html"
  },
  {
    id: "how-students-can-earn",
    category: "Students & Earning",
    tone: "orange",
    image: "https://images.unsplash.com/photo-1600195077077-7c815f540a3d?auto=format&fit=crop&w=900&q=80",
    alt: "A college student and a woman choosing fresh vegetables together at a neighbourhood market.",
    title: "How College Students (18+) Can Earn Respectfully Between Classes",
    excerpt:
      "Skip rigid shifts and long commutes. Learn how flexible hourly visits near your campus can help you build independence alongside college.",
    readTime: "5 min read",
    date: "Jan 2027",
    featured: true,
    content: [
      "Most part-time jobs force students into late-night shifts, long travel hours, or rigid schedules that clash with labs and semester exams. TASKDO is built specifically around student life.",
      "By offering everyday help to nearby families — just a couple of hours at a time — college students aged 18+ can put their free afternoons or weekends to meaningful, rewarding use.",
      "### Ways students can plan their schedule",
      "- **Choose your own visit length:** Short 1–2 hour errands or relaxed half-day sessions that fit between lectures.",
      "- **Stay close to campus:** Focus on neighbourhoods around your college or hostel so you spend time helping, not commuting.",
      "- **Pick tasks that match your strengths:** Tech-savvy students can help with smartphones; book lovers can read aloud; patient mentors can guide younger learners.",
      "- **Use our Estimate Calculator:** Preview how time, type of work, and travel mode affect an illustrative visit estimate before launch.",
      "Ready to prepare your profile ahead of launch? Complete your student dashboard with your college, availability, hobbies, and preferred services so matching is effortless."
    ],
    ctaText: "Try Estimate Calculator",
    ctaHref: "students.html#calculator"
  },
  {
    id: "10-everyday-services",
    category: "Services & Safety",
    tone: "green",
    image: "https://images.unsplash.com/photo-1557844352-761f2565b576?auto=format&fit=crop&w=900&q=80",
    alt: "Two women preparing a simple meal together in a bright kitchen.",
    title: "10 Everyday Tasks TASKDO Students Help Families With",
    excerpt:
      "From grocery runs and phone video calls to board games and gardening, explore the practical tasks included in TASKDO visits.",
    readTime: "4 min read",
    date: "Jan 2027",
    featured: true,
    content: [
      "Sometimes the hardest part of a busy week isn't a big emergency — it's the ten small things that pile up quietly. TASKDO focuses on warm, manageable everyday tasks that bring genuine relief.",
      "### Here is what a student visit can cover",
      "- **1. Market & grocery errands:** Picking up fresh vegetables, daily essentials, or walking alongside to the neighbourhood shop.",
      "- **2. Smartphone & app guidance:** Setting up video calls, organising photos, adjusting text sizes, and navigating everyday apps calmly.",
      "- **3. Morning walks & chats:** Friendly company for a safe, relaxed walk in the nearby park.",
      "- **4. Learning & study time:** Reading, homework help, and creative study activities (with a parent or guardian involved for children).",
      "- **5. Tea & board games:** Chess, carrom, ludo, or quiet conversation over a cup of chai.",
      "- **6. Reading & shared stories:** Reading newspapers, novels, or letters together.",
      "- **7. Gardening & plant care:** Watering balcony pots, repotting flowers, and spending time outdoors.",
      "- **8. Simple meal prep:** Assisting with light, everyday kitchen prep alongside a family member.",
      "- **9. Arts, crafts & hobbies:** Painting, knitting prep, journaling, or creative weekend projects.",
      "- **10. Music & practice time:** Helping a child practise basic guitar, keyboard, or vocal lessons.",
      "Every task is clearly agreed upon in advance so both the family and student feel comfortable and confident."
    ],
    ctaText: "See All Services",
    ctaHref: "index.html#services"
  },
  {
    id: "senior-tech-help",
    category: "Families & Elders",
    tone: "blue",
    image: "https://images.unsplash.com/photo-1758270705290-62b6294dd044?auto=format&fit=crop&w=900&q=80",
    alt: "A college student showing a man how to use his smartphone at home.",
    title: "Why Elders Love Patient, Side-by-Side Smartphone Help",
    excerpt:
      "Modern phones change fast. A calm 1-hour session with a patient college student can make staying connected with family feel effortless.",
    readTime: "4 min read",
    date: "Jan 2027",
    featured: false,
    content: [
      "For many parents and grandparents, smartphones are a lifeline to children living in another city or country — yet confusing menus, tiny fonts, and constant app updates can make technology frustrating.",
      "Trying to troubleshoot a phone over a long-distance call often leaves both sides tired. In-person, unhurried guidance makes all the difference.",
      "### What a tech-help visit looks like",
      "- **Comfortable screen setup:** Increasing text size, simplifying home screens, and organizing important contacts.",
      "- **Video call confidence:** Practising WhatsApp or video calls step by step without rushing.",
      "- **Digital safety basics:** Explaining how to spot suspicious messages and use everyday apps with confidence.",
      "- **Photos & memories:** Backing up cherished family photos and showing how to share albums easily.",
      "Most importantly, students explain things in the family's preferred language — English, Hindi, or a regional tongue — at whatever pace feels comfortable."
    ],
    ctaText: "Join Family Waitlist",
    ctaHref: "index.html#waitlist"
  },
  {
    id: "core-objectives",
    category: "Our Mission",
    tone: "green",
    image: "https://images.unsplash.com/photo-1758598737529-3b326b4c8a55?auto=format&fit=crop&w=900&q=80",
    alt: "A college student and a woman sharing a book and reading together.",
    title: "Our Core Objectives: Bridging Generations Across India",
    excerpt:
      "Beyond errands and tasks, TASKDO aims to fight urban loneliness, empower youth with dignified opportunities, and strengthen local communities.",
    readTime: "5 min read",
    date: "Jan 2027",
    featured: false,
    content: [
      "TASKDO started with a simple observation: two groups in Indian cities often share the same streets yet rarely connect — college students with energy and time, and families or elders who could deeply benefit from a helping hand.",
      "### Four pillars guiding everything we build",
      "- **Dignity for elders:** Supporting independence with warmth, respect, and zero rush.",
      "- **Purposeful earning for students:** Helping 18+ college students build financial confidence without sacrificing their studies.",
      "- **Trust & transparency:** Designing clear scopes, ID checks, and start/end visit confirmations from day one.",
      "- **Stronger neighbourhoods:** Turning nearby campuses and housing societies into caring communities that look out for each other.",
      "Every feature on our platform — from interest-based profiles to clear safety rules — serves these four objectives."
    ],
    ctaText: "Read Our Vision",
    ctaHref: "about.html#vision"
  },
  {
    id: "safety-and-boundaries",
    category: "Services & Safety",
    tone: "orange",
    image: "https://images.unsplash.com/photo-1577897113292-3b95936e5206?auto=format&fit=crop&w=900&q=80",
    alt: "Friends of different ages smiling and playing a board game together.",
    title: "Clear Boundaries, Safe Visits: How TASKDO Protects Both Sides",
    excerpt:
      "Good fences make good neighbours. Learn the safety rules that keep every visit calm, predictable, and respectful for families and students alike.",
    readTime: "4 min read",
    date: "Jan 2027",
    featured: false,
    content: [
      "Trust doesn't happen by accident — it comes from clear expectations. Before any visit begins, TASKDO ensures both the household and the student know exactly what is included and what is off-limits.",
      "### Key safety commitments",
      "- **18+ college students only:** Minors are never eligible to register or conduct visits.",
      "- **Respectful visit scope:** Every visit stays focused on agreed everyday support — full safety guidelines are listed in our FAQ.",
      "- **No medical or nursing tasks:** TASKDO is everyday support only — never medication management, injections, or physical lifting.",
      "- **Parent/guardian presence for children:** Any learning or music visit involving a child should include a parent or guardian.",
      "- **Arrival & close confirmations:** Visits start and end with clear check-ins so families always know when support begins and wraps up.",
      "Clear boundaries protect students as much as they protect families, creating an environment where everyone feels safe."
    ],
    ctaText: "Learn More on Home",
    ctaHref: "index.html#visit"
  },
  {
    id: "supporting-working-parents",
    category: "Families & Elders",
    tone: "blue",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Homework_01.jpg/960px-Homework_01.jpg",
    alt: "Two college students working with a child at a table on a colorful school lesson.",
    title: "Helping Working Parents: Study Time & Calm Evenings",
    excerpt:
      "Balancing full-time jobs, household chores, and kids' homework is tough. Here is how student helpers bring breathing room to busy families.",
    readTime: "3 min read",
    date: "Jan 2027",
    featured: false,
    content: [
      "By 6 PM, most working parents have already run a marathon. Still waiting at home: homework revisions, craft projects, grocery top-ups, and quality family time.",
      "A nearby college student can take the edge off those peak hours — reading stories, assisting with school assignments, helping with creative projects, or running a quick local errand.",
      "### Why families appreciate student mentors",
      "- **Relatable role models:** Children enjoy learning from enthusiastic older students who recently navigated school themselves.",
      "- **Flexible support:** Book help only on exam weeks, project days, or hectic workdays.",
      "- **Calm home atmosphere:** When errands and study prep are covered, evenings become time to actually reconnect.",
      "Remember: for all visits involving children, a parent or guardian should always remain involved."
    ],
    ctaText: "Create Student Profile",
    ctaHref: "register.html"
  },
  {
    id: "turn-hobbies-into-income",
    category: "Students & Earning",
    tone: "green",
    image: "https://images.unsplash.com/photo-1536743939714-23ec5ac2dbae?auto=format&fit=crop&w=900&q=80",
    alt: "Two people smiling as they play chess together at home.",
    title: "Turn Your Hobbies Into Income: Chess, Gardening, Music & Art",
    excerpt:
      "Your favourite weekend passions are valuable skills. See how adding your hobbies to your student profile unlocks joyful, well-matched visits.",
    readTime: "4 min read",
    date: "Jan 2027",
    featured: false,
    content: [
      "You don't need a corporate résumé to brighten someone's afternoon. Some of the most requested visits on TASKDO are centered around simple hobbies you already love.",
      "### Hobbies families genuinely look for",
      "- **Chess & strategy games:** Playing a relaxed match over evening chai.",
      "- **Gardening & plant care:** Repotting balcony plants, pruning herbs, or keeping a terrace garden vibrant.",
      "- **Guitar, keyboard & singing:** Guiding beginners through fun practice sessions.",
      "- **Arts, sketching & crafts:** Creative afternoons that spark joy for elders and kids alike.",
      "- **Reading & conversation:** Discussing books, history, movies, or morning newspapers.",
      "That's why our **upgraded Student Dashboard** now asks for your hobbies, preferred services, languages, and a short bio — so future families can match with students who truly click with them."
    ],
    ctaText: "Update Your Hobbies",
    ctaHref: "dashboard.html"
  },
  {
    id: "inside-a-2-hour-visit",
    category: "Services & Safety",
    tone: "blue",
    image: "https://images.unsplash.com/photo-1767895193594-e9b9e6cdde72?auto=format&fit=crop&w=900&q=80",
    alt: "A man and a college student planting flowers together in a sunny garden.",
    title: "Inside a Typical 2-Hour TASKDO Visit: Minute by Minute",
    excerpt:
      "Wondering what actually happens during a visit? Walk through a calm 2-hour example from arrival confirmation to the end-of-visit note.",
    readTime: "3 min read",
    date: "Jan 2027",
    featured: false,
    content: [
      "If you've never booked neighbourhood student help before, it's natural to wonder how a visit flows. Here is one simple example:",
      "### Sample 2-hour schedule",
      "- **10:00 AM — Arrival & confirmation:** The student arrives at the home and the family confirms the visit has started.",
      "- **10:15 AM — Local errand:** A relaxed trip together to pick up vegetables and household essentials nearby.",
      "- **11:15 AM — Smartphone help:** Sorting out photo albums, ringtone volume, and a video call setup.",
      "- **11:45 AM — Tea & chess:** Unrushed time for conversation and a friendly game of chess.",
      "- **12:00 PM — Wrap-up note:** Both sides close the visit, and the family receives a short summary of everything completed.",
      "No awkward guessing, no rushed clock-watching — just structured, friendly help tailored to the household."
    ],
    ctaText: "See Example Timeline",
    ctaHref: "index.html#visit"
  },
  {
    id: "real-world-skills",
    category: "Students & Earning",
    tone: "orange",
    image: "https://images.unsplash.com/photo-1758612215010-7d792b85488b?auto=format&fit=crop&w=900&q=80",
    alt: "A college student guiding a child as they learn to play guitar.",
    title: "More Than Pocket Money: Skills You Build as a TASKDO Student",
    excerpt:
      "Empathy, communication, reliability, and time management — discover how helping neighbours prepares you for any future career.",
    readTime: "4 min read",
    date: "Jan 2027",
    featured: false,
    content: [
      "Grades and certificates open doors, but the people skills you build in the real world are what help you truly thrive. Spending a few hours a week helping different generations builds strengths no textbook can teach.",
      "### Life skills students develop",
      "- **Clear, patient communication:** Explaining technology or concepts simply without jargon.",
      "- **Empathy & emotional intelligence:** Listening carefully and adapting to someone else's pace.",
      "- **Time management & reliability:** Balancing college lectures, personal goals, and scheduled visits.",
      "- **Community leadership:** Understanding real neighbourhood needs firsthand.",
      "Whether you're studying engineering, arts, medicine, or commerce, being known as dependable, kind, and composed will serve you for decades."
    ],
    ctaText: "Sign Up as a Student",
    ctaHref: "register.html"
  }
];

(() => {
  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function renderArticleBody(blocks) {
    let html = "";
    let listItems = [];

    const flushList = () => {
      if (!listItems.length) return;
      html += `<ul class="blog-article-list">${listItems.map((item) => `<li>${formatInline(item)}</li>`).join("")}</ul>`;
      listItems = [];
    };

    blocks.forEach((line) => {
      if (line.startsWith("### ")) {
        flushList();
        html += `<h3>${escapeHtml(line.slice(4))}</h3>`;
      } else if (line.startsWith("- ")) {
        listItems.push(line.slice(2));
      } else {
        flushList();
        html += `<p>${formatInline(line)}</p>`;
      }
    });
    flushList();
    return html;
  }

  function formatInline(text) {
    return escapeHtml(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  }

  function buildCardHtml(post) {
    return `
      <article class="blog-card" data-post-id="${escapeHtml(post.id)}">
        <button type="button" class="blog-card-trigger" data-open-post="${escapeHtml(post.id)}" aria-label="Read article: ${escapeHtml(post.title)}">
          <div class="blog-card-media">
            <img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.alt)}" loading="lazy" referrerpolicy="no-referrer" width="640" height="420" />
            <span class="blog-badge blog-badge--${escapeHtml(post.tone)}">${escapeHtml(post.category)}</span>
          </div>
          <div class="blog-card-body">
            <div class="blog-meta">
              <span>${escapeHtml(post.date)}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtml(post.readTime)}</span>
            </div>
            <h3 class="blog-card-title">${escapeHtml(post.title)}</h3>
            <p class="blog-card-excerpt">${escapeHtml(post.excerpt)}</p>
            <span class="blog-read-more">
              <span>Read article</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </span>
          </div>
        </button>
      </article>
    `;
  }

  function initBlogModal() {
    let modal = document.getElementById("blog-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "blog-modal";
      modal.className = "blog-modal";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-labelledby", "blog-modal-title");
      modal.hidden = true;
      modal.innerHTML = `
        <div class="blog-modal-backdrop" data-close-modal></div>
        <div class="blog-modal-panel" tabindex="-1">
          <button type="button" class="blog-modal-close" data-close-modal aria-label="Close article">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
          <div id="blog-modal-content"></div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    const contentEl = modal.querySelector("#blog-modal-content");
    const panel = modal.querySelector(".blog-modal-panel");

    function closeModal() {
      modal.hidden = true;
      document.body.style.overflow = "";
    }

    function openPost(postId) {
      const post = TASKDO_BLOG_POSTS.find((p) => p.id === postId);
      if (!post) return;
      contentEl.innerHTML = `
        <div class="blog-modal-hero">
          <img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.alt)}" referrerpolicy="no-referrer" />
        </div>
        <div class="blog-modal-body">
          <div class="blog-meta" style="margin-bottom: 0.75rem;">
            <span class="blog-badge blog-badge--${escapeHtml(post.tone)}" style="position: static;">${escapeHtml(post.category)}</span>
            <span>${escapeHtml(post.date)}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(post.readTime)}</span>
          </div>
          <h2 id="blog-modal-title">${escapeHtml(post.title)}</h2>
          <div class="blog-article-prose">${renderArticleBody(post.content)}</div>
          <div class="blog-modal-footer">
            <a class="btn btn--orange" href="${escapeHtml(post.ctaHref)}">
              <span>${escapeHtml(post.ctaText)}</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
            <button type="button" class="btn btn--outline" data-close-modal>Close article</button>
          </div>
        </div>
      `;
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      panel.scrollTop = 0;
      panel.focus();

      modal.querySelectorAll("[data-close-modal]").forEach((el) => {
        el.addEventListener("click", closeModal);
      });
    }

    modal.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", closeModal);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });

    return { openPost };
  }

  function bindCardClicks(container, openPost) {
    container.querySelectorAll("[data-open-post]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openPost(btn.getAttribute("data-open-post"));
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const fullGrid = document.getElementById("blog-grid");
    const previewGrid = document.getElementById("home-blog-preview");
    if (!fullGrid && !previewGrid) return;

    const { openPost } = initBlogModal();

    if (previewGrid) {
      const featured = TASKDO_BLOG_POSTS.filter((p) => p.featured).slice(0, 3);
      previewGrid.innerHTML = featured.map(buildCardHtml).join("");
      bindCardClicks(previewGrid, openPost);
    }

    if (fullGrid) {
      const searchInput = document.getElementById("blog-search");
      const countEl = document.getElementById("blog-count");
      const filterBtns = document.querySelectorAll("[data-blog-filter]");
      let activeCategory = "All";

      function render() {
        const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
        const filtered = TASKDO_BLOG_POSTS.filter((post) => {
          const catMatch = activeCategory === "All" || post.category === activeCategory;
          const textMatch =
            !q ||
            post.title.toLowerCase().includes(q) ||
            post.excerpt.toLowerCase().includes(q) ||
            post.category.toLowerCase().includes(q);
          return catMatch && textMatch;
        });

        if (countEl) {
          countEl.textContent = `Showing ${filtered.length} of ${TASKDO_BLOG_POSTS.length} articles`;
        }

        if (!filtered.length) {
          fullGrid.innerHTML = `<div class="blog-empty">No articles match your filter. Try another keyword or click <strong>All</strong>.</div>`;
          return;
        }

        fullGrid.innerHTML = filtered.map(buildCardHtml).join("");
        bindCardClicks(fullGrid, openPost);
      }

      filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCategory = btn.getAttribute("data-blog-filter") || "All";
          filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
          render();
        });
      });

      if (searchInput) {
        searchInput.addEventListener("input", render);
      }

      render();

      const hashId = window.location.hash.replace("#", "");
      if (hashId && TASKDO_BLOG_POSTS.some((p) => p.id === hashId)) {
        openPost(hashId);
      }
    }
  });
})();
