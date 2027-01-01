/**
 * Edit these values before launching.
 * Keep the property names unchanged.
 */
const SITE_CONFIG = {
  BRAND_NAME: "TASKDO",
  FAMILY_FORM_URL: "FAMILY_FORM_URL",
  STUDENT_FORM_URL: "STUDENT_FORM_URL",
  WHATSAPP_NUMBER: "+91 7470852682",
  CONTACT_EMAIL: "contact@taskdo.in",
};

/**
 * Illustrative calculator rates (INR). Change these numbers anytime.
 * Final pricing is NOT decided yet — the UI marks all outputs as illustrative.
 */
const STUDENT_CALC_CONFIG = {
  workRates: {
    walks: 100,
    errands: 120,
    tech: 150,
    hobbies: 110,
    home: 130,
    learning: 140,
  },
  vehicles: {
    walk: { base: 0, perKm: 0, needsDistance: false },
    cycle: { base: 20, perKm: 0, needsDistance: false },
    bus: { base: 30, perKm: 3, needsDistance: true },
    scooter: { base: 20, perKm: 5, needsDistance: true },
    car: { base: 40, perKm: 10, needsDistance: true },
  },
};

/**
 * All English and Hindi copy lives here.
 * Note: Hindi translations are drafts and need human review before launch.
 */
const TRANSLATIONS = {
  en: {
    tabbar_aria: "App navigation",
    tab_home: "Home",
    tab_services: "Services",
    tab_how: "How",
    tab_join: "Join",
    tab_faq: "FAQ",
    tiles_badge: "Start here",
    tiles_title: "Everything you need, in a few taps",
    tile_services_title: "Services",
    tile_services_desc: "See the everyday help students can offer.",
    tile_how_title: "How it works",
    tile_how_desc: "A step-by-step example of a visit, and our safety approach.",
    tile_join_title: "Join the waitlist",
    tile_join_desc: "Families and students: register your interest for free.",
    tile_students_title: "For students",
    tile_students_desc: "Pick your vibe, estimate earnings, and see the journey.",
    tile_about_title: "Our Story",
    tile_about_desc: "Why TASKDO exists, our vision, and our founder.",
    tile_faq_title: "FAQ",
    tile_faq_desc: "Quick answers to common questions.",
    services_page_title: "Everyday help, shaped around you",
    services_page_sub: "Small, friendly tasks, from phone help to a walk to the market. Here is what TASKDO plans to offer, and what it will never do.",
    how_page_title: "How a TASKDO visit will work",
    how_page_sub: "From the first message to the last cup of tea, each step is planned to be simple, safe and clear for everyone.",
    join_page_title: "Someone to help, close to home",
    join_page_sub: "Find help for your family, or offer your time as a student. Tell us a little, and we will reach out on WhatsApp when TASKDO launches.",
    faq_page_title: "Questions, answered simply",
    faq_page_sub: "Everything you might wonder about before joining: cost, safety, who can help, and what we are still deciding.",
    services_meta_title: "Services — {BRAND_NAME}",
    services_meta_description: "Everyday help students can offer families and elders: errands, phone help, companionship and more.",
    how_meta_title: "How it works — {BRAND_NAME}",
    how_meta_description: "A simple, safe, step-by-step look at how a TASKDO visit is planned to work.",
    join_meta_title: "Join — {BRAND_NAME}",
    join_meta_description: "Join the free TASKDO waitlist as a family or as a college student (18+).",
    faq_meta_title: "FAQ — {BRAND_NAME}",
    faq_meta_description: "Answers to common questions about TASKDO: cost, safety, eligibility and launch.",
    // ---- end app navigation strings ----
    // Metadata
    meta_title: "{BRAND_NAME} — Coming soon",
    meta_description:
      "Everyday help for women, men, children and families in India, provided by college students aged 18+. Coming soon.",
    privacy_meta_title: "Privacy notice — {BRAND_NAME}",
    privacy_meta_description:
      "Plain-language draft privacy notice explaining what the {BRAND_NAME} waitlist form collects, where it is stored, and how to request deletion.",
    students_meta_title: "For students (18+) — {BRAND_NAME}",
    students_meta_description:
      "Explore how college students aged 18+ in India can share their time, skills and company with people and families nearby through {BRAND_NAME}. Coming soon.",
    work_meta_title: "Work with us — {BRAND_NAME}",
    work_meta_description:
      "Partner or collaborate with {BRAND_NAME} as a college club, housing society, community group, local business, or volunteer builder. Coming soon in India.",
    about_meta_title: "Our Story — Idea, Vision & Founder | {BRAND_NAME}",
    about_meta_description:
      "Our Mission, Our Vision and Meet Our Founder Poonam Chouksey. TaskDo is building a trusted bridge between people who need help and college students — with elders first.",

    // Shared header & nav
    skip_to_main: "Skip to main content",
    brand_home_aria: "{BRAND_NAME} home",
    lang_group_aria: "Choose language",
    nav_group_aria: "Section navigation",
    contact_group_aria: "Contact TASKDO",
    nav_toggle_open_aria: "Open navigation menu",
    nav_toggle_close_aria: "Close navigation menu",
    theme_toggle_dark: "Switch to dark mode",
    theme_toggle_light: "Switch to light mode",
    nav_visit: "Visit",
    nav_help: "Services",
    nav_how: "How it works",
    nav_safety: "Safety",
    nav_faq: "FAQ",
    nav_students: "Students",
    nav_blog: "Blog",
    nav_partners: "Partners",
    nav_work: "Partner",
    nav_about: "About",
    nav_home: "Home",
    nav_waitlist: "Waitlist",
    back_home: "Back to home",

    // Hero
    hero_eyebrow: "Coming soon in India",
    hero_title: "Everyday help,",
    hero_title_accent: "closer to home.",
    hero_subtext:
      "Trusted, everyday assistance from verified college students (18+) for families, elders and individuals.",
    hero_btn_family: "Find Help",
    hero_btn_family_sub: "For you or your family",
    hero_btn_student: "Join as Student",
    hero_btn_student_sub: "Offer your support",
    hero_meta_1: "Students 18+",
    hero_meta_2: "Everyday help",
    hero_meta_3: "Free waitlist",
    hero_chip_top: "For Families & Elders",
    hero_chip_top_desc: "Get help with daily tasks",
    hero_chip_student: "For Students",
    hero_chip_student_desc: "Share your time & skills",
    hero_chip_bottom: "Verified 18+ students",
    hero_card_heading: "Example visit",
    hero_card_badge: "2 hours",
    hero_mini_1_time: "10:00",
    hero_mini_1_text: "Student arrives & family confirms",
    hero_mini_2_time: "10:15",
    hero_mini_2_text: "Shopping together nearby",
    hero_mini_3_time: "11:45",
    hero_mini_3_text: "Tea and a game of chess",
    hero_mini_4_time: "12:00",
    hero_mini_4_text: "Short update sent to family",

    // Placeholder notices
    config_notice_family:
      "The family waitlist form link is not set yet. Replace FAMILY_FORM_URL in script.js.",
    config_notice_student:
      "The student waitlist form link is not set yet. Replace STUDENT_FORM_URL in script.js.",

    // Activity photo showcase
    gallery_badge: "Everyday moments",
    gallery_title: "See what a visit looks like",
    gallery_intro:
      "Warm, calm, everyday help — from neighbourhood errands to learning a phone app or sharing a game of chess.",
    gallery_note:
      "Illustrative images showing the kinds of everyday activities TASKDO plans to offer once launched.",
    act_1_tag: "Shopping",
    act_1_title: "Market & grocery errands",
    act_1_alt:
      "A college student and a woman choosing fresh vegetables together at a neighbourhood market.",
    act_2_tag: "Tech help",
    act_2_title: "Phone, app & video calls",
    act_2_alt:
      "A college student showing a man how to use his smartphone at home.",
    act_3_tag: "Companionship",
    act_3_title: "Morning walks & chats",
    act_3_alt:
      "A college student and a neighbour enjoying a friendly walk together in a sunny park.",
    act_4_tag: "Hobbies",
    act_4_title: "Tea & a game of chess",
    act_4_alt:
      "Two people smiling as they play chess together at home.",
    act_5_tag: "Learning",
    act_5_title: "Study time with a child",
    act_5_alt: "Two college students working with a child at a table on a colorful school lesson.",
    act_6_tag: "Reading",
    act_6_title: "Books & shared stories",
    act_6_alt: "A college student and a woman sharing a book and reading together.",
    act_7_tag: "Gardening",
    act_7_title: "Plants & garden time",
    act_7_alt: "A man and a college student planting flowers together in a sunny garden.",
    act_8_tag: "Cooking",
    act_8_title: "Simple meals together",
    act_8_alt: "Two women preparing a simple meal together in a bright kitchen.",
    act_9_tag: "Creative time",
    act_9_title: "Arts, crafts & creativity",
    act_9_alt: "A college student and a woman making a colorful art project together.",
    act_10_tag: "Game time",
    act_10_title: "Board games for everyone",
    act_10_alt: "Friends of different ages smiling and playing a board game together.",
    act_11_tag: "Music",
    act_11_title: "Music lessons together",
    act_11_alt: "A college student guiding a child as they learn to play guitar.",

    // Services overview
    services_badge: "Planned services",
    services_title: "Practical help, shaped around your needs",
    services_intro:
      "TASKDO plans to connect people and families with friendly, everyday support from college students aged 18+.",
    service_1_title: "Shopping & local errands",
    service_1_desc:
      "Make a grocery run, pick up everyday essentials, or get help with nearby errands.",
    service_2_title: "Phone & digital help",
    service_2_desc:
      "Learn to use a phone, app, video call, or other everyday technology at your own pace.",
    service_3_title: "Learning & study time",
    service_3_desc:
      "Get friendly support with reading, homework, and learning activities. A parent or guardian should be involved when helping children.",
    service_4_title: "Walks & companionship",
    service_4_desc:
      "Enjoy a relaxed walk, conversation, or a little company during the day.",
    service_5_title: "Hobbies & games",
    service_5_desc:
      "Share a book, play chess or board games, make art, or spend time on a favourite hobby.",
    service_6_title: "Flexible family support",
    service_6_desc:
      "Choose a visit length and everyday task that suits your household, with clear expectations.",

    // Split-door audience switcher
    portal_badge: "Two worlds, one platform",
    portal_title: "For everyone who needs help — and 18+ students who provide it",
    portal_intro:
      "Switch below to see how {BRAND_NAME} is planned to work for your side before we launch.",
    portal_tab_family: "For people & families",
    portal_tab_student: "For college students (18+)",
    portal_family_title: "Everyday help for the people who matter to you",
    portal_family_desc:
      "Arrange a nearby college student (18+) by the hour or day for a woman, man, child or family member who could use help with daily tasks, learning or companionship. A parent or guardian should be involved for children.",
    portal_family_p1: "Clear arrival and end-of-visit confirmation",
    portal_family_p2: "Everyday help with groceries, phones, and apps",
    portal_family_p3: "No handling of cash, cards, PINs, or OTPs",
    portal_family_cta: "Join the help waitlist",
    portal_student_title: "Meaningful, flexible help near your campus",
    portal_student_desc:
      "Spend a couple of hours helping people in your community — women, men or children — with everyday tasks, learning or a shared hobby, with clear expectations for every visit.",
    portal_student_p1: "Open to college students aged 18 or older in India",
    portal_student_p2: "Flexible visits by the hour or day",
    portal_student_p3: "Simple everyday tasks, no nursing or lifting",
    portal_student_cta: "Join student waitlist",

    // Timeline
    timeline_label: "Example visit",
    timeline_title: "A visit, hour by hour",
    timeline_intro:
      "Every visit is planned around what the person being helped wants to do that day. Here is one simple two-hour example.",
    timeline_duration: "2-hour example · 5 clear stops",
    timeline_1_time: "10:00",
    timeline_1_title: "Student arrives and the family confirms",
    timeline_1_desc:
      "The student reaches home and the family confirms the visit has started.",
    timeline_2_time: "10:15",
    timeline_2_title: "Shopping together",
    timeline_2_desc:
      "A calm trip to the nearby market or grocery shop for everyday items.",
    timeline_3_time: "11:15",
    timeline_3_title: "Help with a phone or app",
    timeline_3_desc:
      "Sorting out messages, photos, video calls, or everyday phone settings together.",
    timeline_4_time: "11:45",
    timeline_4_title: "Tea and a game of chess",
    timeline_4_desc:
      "Unrushed time for conversation, tea, and a favourite hobby or board game.",
    timeline_5_time: "12:00",
    timeline_5_title: "Visit ends and the family gets a short note",
    timeline_5_desc:
      "Both sides close the visit, and the family receives a brief summary of what happened.",
    timeline_footnote:
      "This is only an example of how a visit could look. Actual timing and activities will depend on what your family asks for.",

    // Help / Will not
    scope_badge: "Clear boundaries",
    scope_title: "What students will help with, and what they will not",
    scope_intro:
      "We want expectations to be clear and respectful for both families and students from day one.",
    scope_yes_title: "What students will help with",
    scope_yes_1: "Shopping and everyday errands nearby",
    scope_yes_2: "Phone, app, and video call help",
    scope_yes_3: "Companionship, walks, and friendly conversation",
    scope_yes_4: "Hobbies, reading, chess, and games",
    scope_no_title: "What students will not do",
    scope_no_1: "No medical care, nursing, or injections",
    scope_no_2: "No giving or managing medicines",
    scope_no_3: "No bathing, lifting, or personal care",
    scope_no_4: "No handling of cash, cards, PINs, or OTPs",

    // How it will work
    steps_badge: "Simple flow",
    steps_title: "How it will work",
    steps_intro:
      "We are keeping the planned process simple for families and college students.",
    step_1_title: "Register",
    step_1_desc: "Share your basic details and interest on the waitlist form.",
    step_2_title: "Get verified",
    step_2_desc: "Before visits begin, participants will complete our planned checks.",
    step_3_title: "Book",
    step_3_desc: "Choose a time by the hour or day for the everyday help you need.",
    step_4_title: "Confirm arrival",
    step_4_desc: "Both the student and the family confirm when the visit starts.",
    step_5_title: "Give feedback",
    step_5_desc: "After the visit, share how it went so we can keep improving.",

    // Planned safety measures
    safety_label: "Planned, not live yet",
    safety_title: "Planned safety measures",
    safety_disclaimer:
      "These features are planned and do not exist yet. No service can guarantee complete safety. We will clearly explain how each planned measure works before we launch.",
    safety_tag: "Planned",
    safety_1_title: "ID and college checks",
    safety_1_desc: "Planned identity and college checks for participating students (18+) before visits.",
    safety_2_title: "Two-sided check-in",
    safety_2_desc: "Planned confirmation by both the student and the family at the start and end of a visit.",
    safety_3_title: "SOS button",
    safety_3_desc: "A planned SOS button to quickly alert contacts if help is needed during a visit.",
    safety_4_title: "Family updates",
    safety_4_desc: "Planned short updates so the family knows when a visit starts and finishes.",

    // Partners section (index.html)
    partners_badge: "Future partners",
    partners_title: "Growing with our community",
    partners_intro:
      "We are opening early conversations with colleges, neighbourhood groups and friendly local spaces across India who want to shape {BRAND_NAME} with us.",
    partner_1_title: "Colleges & campuses",
    partner_1_desc:
      "Student cells, NSS clubs and campus societies helping 18+ students connect with meaningful local visits.",
    partner_2_title: "Housing societies & RWAs",
    partner_2_desc:
      "Resident committees introducing warm, dependable everyday help to families right in their neighbourhood.",
    partner_3_title: "Senior & hobby clubs",
    partner_3_desc:
      "Morning walk circles, reading groups and community clubs where friendly conversations already happen.",
    partner_4_title: "Local shops & spaces",
    partner_4_desc:
      "Bookstores, cafés, markets and welcoming neighbourhood hubs that love bringing generations together.",
    partners_slots_title: "Organisations we'd love to collaborate with",
    partners_slots_sub: "30 inspiring universities, clubs & communities across India",
    partners_open_all: "We are open to partnering with anyone who is willing to work with us.",
    partners_wishlist_note:
      "Aspirational list only — these names represent institutions, student clubs and communities we hope to collaborate with in the future, not current partners or endorsements.",
    wp_type_univ: "University",
    wp_type_club: "Student club",
    wp_type_comm: "Community",
    partner_slot_1: "Your college here",
    partner_slot_2: "Your society here",
    partner_slot_3: "Your club here",
    partner_slot_4: "Your community here",
    partners_cta_work: "Work with us",
    partners_cta_students: "Explore student page",

    // Students page
    st_eyebrow: "For college students (18+)",
    st_title: "Your free hours can",
    st_title_accent: "brighten someone's day.",
    st_lead:
      "Help people and families nearby with shopping, smartphones, walks, learning or a game of chess — clear expectations, local neighbourhoods, and flexible visits.",
    st_cta_primary: "Join student waitlist",
    st_cta_secondary: "Pick your vibe",
    st_cta_calc: "Estimate calculator",
    calc_badge: "Interactive calculator",
    calc_title: "Estimate a visit by time, work & vehicle",
    calc_intro:
      "Adjust hours, pick the type of help, and choose how you'll travel to see an illustrative sample estimate. Final rates will be confirmed before launch.",
    calc_step_time: "Time per visit",
    calc_preset_1: "1 hr",
    calc_preset_2: "2 hrs",
    calc_preset_4: "4 hrs",
    calc_preset_8: "Full day (8 hrs)",
    calc_step_work: "Type of work",
    calc_w_walks: "Walks & chats",
    calc_w_errands: "Shopping & errands",
    calc_w_tech: "Tech & phones",
    calc_w_hobbies: "Chess & hobbies",
    calc_w_home: "Kitchen & garden",
    calc_w_learning: "Reading & study",
    calc_step_vehicle: "Vehicle used",
    calc_v_walk: "On foot",
    calc_v_cycle: "Bicycle",
    calc_v_bus: "Bus / metro",
    calc_v_scooter: "Scooter / bike",
    calc_v_car: "Car",
    calc_distance_label: "Round-trip distance",
    calc_step_visits: "Visits per month",
    calc_summary_badge: "Assumption only · Not actual*",
    calc_warn_title: "Not actual pricing — assumption only",
    calc_warn_body:
      "These numbers are only to help you imagine how a visit estimate could vary based on multiple factors like time, type of work, vehicle used, and distance. Actual pricing is not decided yet.",
    calc_total_label: "Assumed example per visit",
    calc_disclaimer:
      "*Assumption only — this is NOT actual pricing. It only shows how an estimate could change based on time, work type, vehicle, distance, and other factors.",
    calc_hr_singular: "hr",
    calc_hr_plural: "hrs",
    calc_visit_singular: "visit",
    calc_visit_plural: "visits",
    calc_monthly_prefix: "Monthly",
    calc_flat_suffix: "flat*",
    st_collage_1: "Phone & tech help",
    st_collage_2: "Chess & chai",
    st_collage_3: "Market errands",

    st_vibe_badge: "Interactive preview",
    st_vibe_title: "Pick the kind of visits you'd enjoy",
    st_vibe_intro:
      "Tap an interest below to see what a typical visit could feel like once {BRAND_NAME} launches.",
    st_vibe_chip_tech: "Tech & phones",
    st_vibe_chip_errands: "Shopping & errands",
    st_vibe_chip_walks: "Walks & chats",
    st_vibe_chip_chess: "Chess & hobbies",
    st_vibe_chip_learning: "Reading & learning",
    st_vibe_chip_home: "Kitchen & garden",

    st_why_badge: "Why students join",
    st_why_title: "Built around student life",
    st_why_intro:
      "We want every visit to feel worthwhile, respectful and easy to fit alongside college.",
    st_why_1_title: "Fits around lectures",
    st_why_1_desc: "Planned flexible visits by the hour or day — no rigid shifts getting in the way of exams.",
    st_why_2_title: "Close to your neighbourhood",
    st_why_2_desc: "Focused on nearby communities so you spend time helping people, not stuck in long commutes.",
    st_why_3_title: "Real people skills",
    st_why_3_desc: "Build patience, communication and empathy while connecting with different generations.",
    st_why_4_title: "Clear boundaries",
    st_why_4_desc: "Every visit is scoped clearly in advance — friendly everyday tasks with no surprises.",

    st_journey_badge: "Your journey",
    st_journey_title: "From waitlist to first visit",
    st_journey_intro: "Here is the simple flow we are planning for students aged 18+.",
    st_j1_title: "Join the waitlist",
    st_j1_desc: "Share your name, phone, area and interests. It's free and takes a minute.",
    st_j2_title: "Complete planned checks",
    st_j2_desc: "Before launch visits begin, students will complete planned ID and college checks.",
    st_j3_title: "Choose visits you like",
    st_j3_desc: "Pick times and everyday activities that match your comfort and schedule.",
    st_j4_title: "Visit & share feedback",
    st_j4_desc: "Confirm arrival, enjoy the visit, close it together and share how it went.",

    st_faq_title: "Questions students ask",
    st_faq_q1: "Do I need prior experience?",
    st_faq_a1:
      "No formal experience is needed — just kindness, patience and a willingness to help with everyday things like phones, errands or conversation.",
    st_faq_q2: "Can I choose which activities I help with?",
    st_faq_a2:
      "That is our plan. When we launch, you'll be able to share your interests — from tech help to chess or walks — so visits feel like a natural fit.",
    st_faq_q3: "Is joining the waitlist free?",
    st_faq_a3:
      "Yes. Joining the waitlist is completely free and does not commit you to taking visits.",

    st_cta_title: "Ready to be part of the first wave?",
    st_cta_sub:
      "Join the free student waitlist today — or reach out if you run a college club and want to collaborate.",
    st_cta_partner: "Running a college club?",

    // Work with us page
    ww_eyebrow: "Collaborate & partner",
    ww_title: "Let's build everyday",
    ww_title_accent: "kindness together.",
    ww_lead:
      "We're early, open-minded and building {BRAND_NAME} from the ground up in India. If you care about students, families or stronger neighbourhoods, we'd love to talk.",
    ww_cta_primary: "Build your intro note",
    ww_cta_secondary: "Email contact@taskdo.in",
    ww_hero_c1_title: "Honest early stage",
    ww_hero_c1_desc: "No inflated numbers — just an idea we care deeply about and want to shape with real people.",
    ww_hero_c2_title: "Local-first pilots",
    ww_hero_c2_desc: "Starting neighbourhood by neighbourhood with communities who know their people best.",
    ww_hero_c3_title: "Open to creative ideas",
    ww_hero_c3_desc: "Campus drives, weekend hobby circles, pilot societies or product feedback — tell us what you imagine.",

    ww_ways_badge: "How we can team up",
    ww_ways_title: "Ways to work with us",
    ww_ways_intro: "Whether you represent a group or simply want to pitch in personally, there's a spot for you.",
    ww_way_1_title: "Campus & college partnerships",
    ww_way_1_desc: "Host an awareness chat, share the waitlist with student clubs, or help us understand what students need most.",
    ww_way_2_title: "Housing societies & RWAs",
    ww_way_2_desc: "Explore a small, feedback-first pilot with families inside your society before wider rollout.",
    ww_way_3_title: "Local community & hobby clubs",
    ww_way_3_desc: "Co-host intergenerational chai mornings, phone-help tables, reading circles or chess afternoons.",
    ww_way_4_title: "Builders, designers & city leads",
    ww_way_4_desc: "Want to volunteer ideas, help test prototypes, or introduce {BRAND_NAME} to your neighbourhood? Reach out.",

    ww_builder_badge: "Quick intro builder",
    ww_builder_title: "Start a conversation in 10 seconds",
    ww_builder_intro:
      "Pick who you are and how you'd like to collaborate — we'll draft a friendly note you can send on WhatsApp or Gmail.",
    ww_step_1_label: "1. Who are you?",
    ww_step_2_label: "2. What sounds interesting?",
    ww_role_college: "College / campus club",
    ww_role_rwa: "Housing society / RWA",
    ww_role_club: "Senior / hobby club",
    ww_role_shop: "Local business / café",
    ww_role_builder: "Individual / volunteer",
    ww_goal_pilot: "Start in my area",
    ww_goal_session: "Host an intro session",
    ww_goal_codesign: "Share ideas & co-design",
    ww_goal_spread: "Spread the word",
    ww_preview_title: "Your ready-to-send message",
    ww_preview_sub: "No forms required — pick an option below to open WhatsApp or Gmail directly.",
    ww_send_wa: "Send on WhatsApp",
    ww_send_gmail: "Open in Gmail",
    ww_copy_btn: "Copy message",
    ww_copied: "Copied to clipboard! Paste it anywhere you like.",
    ww_copy_fail: "Could not copy automatically — please select and copy the text above.",

    ww_process_badge: "What happens next",
    ww_process_title: "Simple, human, zero pressure",
    ww_p1_title: "Say hello",
    ww_p1_desc: "Send a quick WhatsApp message or email introducing yourself and your neighbourhood or group.",
    ww_p2_title: "Friendly chat",
    ww_p2_desc: "We'll have a short, honest conversation about goals, timing and what feels useful locally.",
    ww_p3_title: "Shape it together",
    ww_p3_desc: "Start with a small idea — a meetup, a waitlist share, or a local pilot — and learn as we go.",

    ww_cta_title: "Curious about how visits will feel?",
    ww_cta_sub: "Explore the main overview or see the dedicated experience we're planning for college students.",
    ww_cta_home: "Explore home page",
    ww_cta_students: "View students page",

    // About / Our Story page
    ab_eyebrow: "Coming soon · Our Story",
    ab_hero_title: "Help for every age,",
    ab_hero_accent: "with elders first.",
    ab_hero_lead:
      "TaskDo is being built to connect people who need a helping hand with college students who have time and skills to offer — guided by safety, trust, and genuine care.",
    ab_jump_idea: "Our Mission",
    ab_jump_vision: "Our Vision",
    ab_jump_founder: "Meet Our Founder",
    ab_orb_elders: "Elders first",
    ab_orb_students: "Students 18+",
    ab_orb_parents: "Working parents",
    ab_orb_women: "Women",
    ab_orb_men: "Men",
    ab_orb_child: "Child",
    ab_orb_kids: "Kids",

    ab_idea_badge: "Our Mission",
    ab_idea_title: "Our Mission",
    ab_idea_p1:
      "Everyone needs a helping hand sometimes: a child, a working parent, a woman or man with a packed schedule, or an elder living on their own.",
    ab_idea_p2:
      "TaskDo is being built to connect people who need help with college students who have time and skills to offer. You will be able to book a student for an hour or a day for shopping, errands, care support, company or learning. Students will earn through meaningful work and can share their hobbies and professional skills.",
    ab_idea_focus:
      "Our main focus is elders, because a little timely help can make a big difference in their daily lives.",
    ab_coming_soon: "Coming soon.",
    ab_who_elders_t: "Elders living alone",
    ab_who_elders_d: "Our main focus — timely, warm help that brightens everyday life.",
    ab_who_parents_t: "Working parents",
    ab_who_parents_d: "An extra pair of dependable hands during busy weeks.",
    ab_who_adults_t: "Packed schedules",
    ab_who_adults_d: "Support for women and men balancing work, home and errands.",
    ab_who_children_t: "Children",
    ab_who_children_d: "Learning & hobbies, with bookings made by a parent or guardian.",

    ab_vision_badge: "Our Vision",
    ab_vision_headline: "Help for every age, with elders first.",
    ab_vision_body:
      "We want TaskDo to be a trusted bridge between people who need support and students ready to give it. Safety and trust will guide how we design the platform, especially for elders and children. Bookings for children will be made by a parent or guardian.",
    ab_br_left_t: "People who need support",
    ab_br_left_d: "Elders, working parents, busy adults, and children (booked by a parent or guardian).",
    ab_br_center: "Safety & Trust",
    ab_br_right_t: "College students (18+)",
    ab_br_right_d: "Ready to earn through meaningful work and share hobbies and professional skills.",

    ab_founder_badge: "Leadership",
    ab_founder_heading: "Meet Our Founder",
    ab_founder_alt: "Poonam Chouksey, Founder of TaskDo",
    ab_founder_name: "Poonam Chouksey",
    ab_founder_role: "Founder, TaskDo",
    ab_founder_p1:
      "Poonam Chouksey brings strong experience in IT to TaskDo. She is leading an effort to connect people who need a helping hand with college students who have the time and skills to offer it.",
    ab_founder_p2:
      "Her vision is a platform open to every age, from children to working adults and parents, with a special focus on elders. Through TaskDo, she aims to make everyday help easier to reach while giving students a chance to earn and grow.",
    ab_founder_quote:
      "Everyone needs help at some point. TaskDo is our effort to make that help easier to reach, starting with our elders.",

    ab_cta_title: "Be part of the journey from day one.",
    ab_cta_sub:
      "Join the waitlist as a family or student, or reach out to collaborate as we build TaskDo together.",

    // Coming soon
    soon_badge: "On the roadmap",
    soon_title: "Coming soon",
    soon_intro:
      "Other features we plan to build after our initial rollout:",
    soon_1_title: "Family account",
    soon_1_desc: "One simple place for people and families to manage bookings and visit notes.",
    soon_2_title: "Booking by phone or WhatsApp",
    soon_2_desc: "An option to request visits without needing to use a full website or app.",
    soon_3_title: "Hobby and skill sharing",
    soon_3_desc: "Matching visits around shared interests like music, reading, gardening, or chess.",

    // FAQ
    faq_badge: "Questions",
    faq_title: "Common questions",
    faq_q1: "When will it start?",
    faq_a1:
      "We have not set a launch date yet. This page is only to share the idea and collect waitlist interest. We will contact people on the waitlist when we are ready to start.",
    faq_q2: "Who can join?",
    faq_a2:
      "Women, men, children (with a parent or guardian involved) and families who need everyday, non-medical help, as well as college students aged 18 or older in India who want to provide it.",
    faq_q3: "What can't students do?",
    faq_a3:
      "Students will not do any medical or nursing work — no injections, medicines, bathing, or lifting. They also will not handle cash, bank cards, PINs, or OTPs.",
    faq_q4: "Is there a cost to join the waitlist?",
    faq_a4:
      "No. Joining the waitlist is free and does not commit you to booking or working.",

    // Closing CTA banner
    cta_title: "Interested? Join the free waitlist.",
    cta_subtext:
      "Leave your interest today and we will reach out when {BRAND_NAME} is ready to launch.",

    // Footer
    footer_status:
      "Not launched yet. Waitlist open to people and families who need help, and college students (18+) who can provide it.",
    footer_whatsapp_label: "Message us on WhatsApp",
    footer_whatsapp_placeholder: "WhatsApp (WHATSAPP_NUMBER)",
    footer_email_label: "Email us",
    footer_privacy_note:
      "This website does not use analytics or tracking cookies.",
    footer_privacy_link: "Read our draft privacy notice",
    mf_tagline: "Help for every age, with elders first.",
    mf_desc: "Everyone needs a helping hand sometimes. TaskDo connects you with college students (18+) nearby.",
    mf_app_label: "TaskDo app — Coming soon",
    mf_store_sub: "Coming soon on",
    mf_col_you: "For you",
    mf_col_students: "For Students",
    mf_col_partners: "Partners",
    mf_col_company: "Company",
    mf_col_policies: "Policies",
    mf_boundaries: "Clear boundaries",
    mf_vibe: "Pick your vibe",
    mf_calc: "Estimate calculator",
    mf_student_wl: "Student waitlist",
    mf_intro_builder: "Start a chat",
    mf_privacy_short: "Privacy notice",
    mf_cookies: "No tracking cookies",
    mf_copyright: "© 2026 TASKDO · Not launched yet. Built with care in India.",

    // Privacy page
    privacy_draft_banner:
      "Draft — needs legal review before public launch. This text explains our planned waitlist practices in plain language.",
    privacy_title: "Privacy notice",
    privacy_intro:
      "This notice explains what information the {BRAND_NAME} waitlist form collects, why we ask for it, where it is stored, and how you can ask us to delete it.",
    privacy_s1_title: "What the waitlist form collects",
    privacy_s1_intro: "When you choose to join the waitlist, the form asks for:",
    privacy_s1_item1: "Your name",
    privacy_s1_item2: "Your phone number",
    privacy_s1_item3: "Your area or neighbourhood",
    privacy_s1_item4: "Your interest (seeking everyday help or joining as a student)",
    privacy_s2_title: "Why we collect it",
    privacy_s2_body:
      "We collect these details only to understand where families and students are interested, and to contact you with updates when {BRAND_NAME} is ready to launch. We do not sell your information.",
    privacy_s3_title: "Where it is stored",
    privacy_s3_body:
      "Waitlist responses are collected and stored in Google Forms. Google's own terms and privacy policies also apply to that storage. This website itself has no backend database, login, or payment system.",
    privacy_s4_title: "Cookies and analytics",
    privacy_s4_body:
      "This website uses no analytics tools, advertising scripts, or tracking cookies. Your theme choice is saved in this browser's local storage. Switching between English and Hindi updates the page text and the link address (?lang=hi).",
    privacy_s5_title: "How to ask for deletion",
    privacy_s5_body:
      "If you want us to delete the details you submitted on the waitlist form, please email us at {CONTACT_EMAIL} with the name and phone number you used so we can find and remove your entry.",
    privacy_contact_heading: "Contact",
    privacy_contact_body:
      "For privacy questions or deletion requests, email {CONTACT_EMAIL}.",
  },

  hi: {
    tabbar_aria: "ऐप नेविगेशन",
    tab_home: "होम",
    tab_services: "सेवाएँ",
    tab_how: "कैसे",
    tab_join: "जुड़ें",
    tab_faq: "सवाल",
    tiles_badge: "यहाँ से शुरू करें",
    tiles_title: "ज़रूरी सब कुछ, कुछ ही टैप में",
    tile_services_title: "सेवाएँ",
    tile_services_desc: "छात्र रोज़मर्रा में किन कामों में मदद कर सकते हैं, देखें।",
    tile_how_title: "यह कैसे काम करेगा",
    tile_how_desc: "एक विज़िट का चरण-दर-चरण उदाहरण और हमारा सुरक्षा तरीका।",
    tile_join_title: "वेटलिस्ट में जुड़ें",
    tile_join_desc: "परिवार और छात्र: मुफ़्त में अपनी रुचि दर्ज करें।",
    tile_students_title: "छात्रों के लिए",
    tile_students_desc: "अपना मिज़ाज चुनें, कमाई का अनुमान देखें और सफ़र समझें।",
    tile_about_title: "हमारी कहानी",
    tile_about_desc: "TASKDO क्यों बना, हमारा विज़न और हमारे संस्थापक।",
    tile_faq_title: "सवाल-जवाब",
    tile_faq_desc: "आम सवालों के त्वरित जवाब।",
    services_page_title: "आपकी ज़रूरत के हिसाब से रोज़मर्रा की मदद",
    services_page_sub: "छोटे, दोस्ताना काम, फ़ोन की मदद से लेकर बाज़ार तक साथ चलने तक। देखें TASKDO क्या देने की योजना बना रहा है, और क्या कभी नहीं करेगा।",
    how_page_title: "TASKDO की एक विज़िट कैसे होगी",
    how_page_sub: "पहले संदेश से लेकर आख़िरी कप चाय तक, हर कदम सरल, सुरक्षित और सबके लिए साफ़ रखा गया है।",
    join_page_title: "पास का साथ, पास ही मदद",
    join_page_sub: "परिवार के लिए मदद खोजें, या छात्र के रूप में अपना समय दें। थोड़ा बताएँ, लॉन्च पर हम WhatsApp पर संपर्क करेंगे।",
    faq_page_title: "सवालों के सीधे जवाब",
    faq_page_sub: "जुड़ने से पहले आपके मन में आने वाले सवाल: लागत, सुरक्षा, मदद कौन करेगा, और अभी क्या तय होना बाकी है।",
    services_meta_title: "सेवाएँ — {BRAND_NAME}",
    services_meta_description: "परिवारों और बुज़ुर्गों के लिए छात्रों की रोज़मर्रा की मदद: काम-काज, फ़ोन सहायता, साथ और बहुत कुछ।",
    how_meta_title: "यह कैसे काम करेगा — {BRAND_NAME}",
    how_meta_description: "TASKDO की एक विज़िट कैसे होगी, इसका सरल, सुरक्षित और चरण-दर-चरण विवरण।",
    join_meta_title: "जुड़ें — {BRAND_NAME}",
    join_meta_description: "परिवार या कॉलेज छात्र (18+) के रूप में मुफ़्त TASKDO वेटलिस्ट में जुड़ें।",
    faq_meta_title: "सवाल-जवाब — {BRAND_NAME}",
    faq_meta_description: "TASKDO के बारे में आम सवालों के जवाब: लागत, सुरक्षा, पात्रता और लॉन्च।",
    // ---- end app navigation strings ----
    // Metadata
    meta_title: "{BRAND_NAME} — जल्द आ रहा है",
    meta_description:
      "भारत में महिलाओं, पुरुषों, बच्चों और परिवारों के लिए रोज़मर्रा की मदद — 18+ कॉलेज छात्रों द्वारा। जल्द आ रहा है।",
    privacy_meta_title: "गोपनीयता सूचना — {BRAND_NAME}",
    privacy_meta_description:
      "{BRAND_NAME} वेटलिस्ट फ़ॉर्म क्या जानकारी लेता है, वह कहाँ सुरक्षित रखी जाती है, और उसे हटवाने का तरीका।",
    students_meta_title: "छात्रों (18+) के लिए — {BRAND_NAME}",
    students_meta_description:
      "जानिए कि भारत में 18+ कॉलेज छात्र {BRAND_NAME} के ज़रिए अपने समय, कौशल और साथ से पास के लोगों और परिवारों की मदद कैसे कर सकेंगे। जल्द आ रहा है।",
    work_meta_title: "हमारे साथ जुड़ें — {BRAND_NAME}",
    work_meta_description:
      "कॉलेज क्लब, हाउसिंग सोसाइटी, सामुदायिक समूह, स्थानीय व्यवसाय या स्वयंसेवक के रूप में {BRAND_NAME} के साथ जुड़ें। भारत में जल्द आ रहा है।",
    about_meta_title: "हमारी कहानी — विचार, दृष्टिकोण और संस्थापक | {BRAND_NAME}",
    about_meta_description:
      "हमारा विचार, हमारा दृष्टिकोण और संस्थापक पूनम चौकसे से मिलें। TaskDo हर उम्र के लोगों और कॉलेज छात्रों के बीच एक भरोसेमंद सेतु बना रहा है — बुज़ुर्गों को पहले रखते हुए।",

    // Shared header & nav
    skip_to_main: "मुख्य सामग्री पर जाएँ",
    brand_home_aria: "{BRAND_NAME} मुख्य पृष्ठ",
    lang_group_aria: "भाषा चुनें",
    nav_group_aria: "अनुभाग नेविगेशन",
    contact_group_aria: "TASKDO से संपर्क करें",
    nav_toggle_open_aria: "नेविगेशन मेनू खोलें",
    nav_toggle_close_aria: "नेविगेशन मेनू बंद करें",
    theme_toggle_dark: "डार्क मोड चालू करें",
    theme_toggle_light: "लाइट मोड चालू करें",
    nav_visit: "उदाहरण मुलाक़ात",
    nav_help: "हमारी सेवाएँ",
    nav_how: "प्रक्रिया",
    nav_safety: "सुरक्षा",
    nav_faq: "सवाल",
    nav_students: "छात्रों के लिए",
    nav_partners: "साझेदार",
    nav_work: "हमारे साथ जुड़ें",
    nav_about: "हमारी कहानी",
    nav_home: "होम",
    nav_waitlist: "वेटलिस्ट से जुड़ें",
    back_home: "मुख्य पृष्ठ पर वापस जाएँ",

    // Hero
    hero_eyebrow: "भारत में जल्द आ रहा है",
    hero_title: "रोज़मर्रा की मदद,",
    hero_title_accent: "अब आपके पास।",
    hero_subtext:
      "परिवारों, बुज़ुर्गों और सभी लोगों के लिए 18+ सत्यापित कॉलेज छात्रों से भरोसेमंद, रोज़मर्रा की सहायता।",
    hero_btn_family: "मदद पाएँ",
    hero_btn_family_sub: "आपके या आपके परिवार के लिए",
    hero_btn_student: "छात्र के रूप में जुड़ें",
    hero_btn_student_sub: "अपना सहयोग दें",
    hero_meta_1: "केवल 18+ छात्र",
    hero_meta_2: "रोज़मर्रा की मदद",
    hero_meta_3: "निःशुल्क वेटलिस्ट",
    hero_chip_top: "परिवारों और बुज़ुर्गों के लिए",
    hero_chip_top_desc: "रोज़मर्रा के कामों में मदद पाएँ",
    hero_chip_student: "छात्रों के लिए",
    hero_chip_student_desc: "अपना समय और कौशल साझा करें",
    hero_chip_bottom: "सत्यापित 18+ छात्र",
    hero_card_heading: "उदाहरण मुलाक़ात",
    hero_card_badge: "2 घंटे",
    hero_mini_1_time: "10:00",
    hero_mini_1_text: "छात्र पहुँचता है और परिवार पुष्टि करता है",
    hero_mini_2_time: "10:15",
    hero_mini_2_text: "पास में साथ खरीदारी",
    hero_mini_3_time: "11:45",
    hero_mini_3_text: "चाय और शतरंज का खेल",
    hero_mini_4_time: "12:00",
    hero_mini_4_text: "परिवार को छोटा अपडेट",

    // Placeholder notices
    config_notice_family:
      "परिवार वेटलिस्ट फ़ॉर्म का लिंक अभी सेट नहीं है। कृपया script.js में FAMILY_FORM_URL बदलें।",
    config_notice_student:
      "छात्र वेटलिस्ट फ़ॉर्म का लिंक अभी सेट नहीं है। कृपया script.js में STUDENT_FORM_URL बदलें।",

    // Activity photo showcase
    gallery_badge: "रोज़मर्रा के पल",
    gallery_title: "देखिए एक मुलाक़ात कैसी दिखती है",
    gallery_intro:
      "अपनापन, शांत साथ और रोज़मर्रा की मदद — बाज़ार के छोटे कामों से लेकर फ़ोन सीखने या शतरंज खेलने तक।",
    gallery_note:
      "ये उदाहरण चित्र हैं जो दिखाते हैं कि लॉन्च के बाद TASKDO किस तरह की रोज़मर्रा की मदद की योजना रखता है।",
    act_1_tag: "खरीदारी",
    act_1_title: "बाज़ार और किराना के काम",
    act_1_alt:
      "एक कॉलेज छात्र और महिला मोहल्ले के बाज़ार में साथ ताज़ी सब्ज़ियाँ चुन रहे हैं।",
    act_2_tag: "फ़ोन मदद",
    act_2_title: "फ़ोन, ऐप और वीडियो कॉल",
    act_2_alt:
      "एक कॉलेज छात्र घर पर एक पुरुष को स्मार्टफोन चलाना सिखा रहा है।",
    act_3_tag: "साथ और बातचीत",
    act_3_title: "सुबह की सैर और गपशप",
    act_3_alt:
      "एक कॉलेज छात्र और पड़ोसी धूप वाले पार्क में साथ सैर कर रहे हैं।",
    act_4_tag: "शौक और खेल",
    act_4_title: "चाय और शतरंज का खेल",
    act_4_alt:
      "दो लोग घर पर साथ शतरंज खेलते हुए मुस्कुरा रहे हैं।",
    act_5_tag: "पढ़ाई",
    act_5_title: "बच्चे के साथ पढ़ाई का समय",
    act_5_alt: "दो कॉलेज छात्र एक बच्चे को मेज़ पर रंगीन पाठ पढ़ने में मदद कर रहे हैं।",
    act_6_tag: "पढ़ना",
    act_6_title: "किताबें और कहानियाँ",
    act_6_alt: "एक कॉलेज छात्र और एक महिला साथ में किताब पढ़ रहे हैं।",
    act_7_tag: "बाग़वानी",
    act_7_title: "पौधे और बगीचे का समय",
    act_7_alt: "एक पुरुष और कॉलेज छात्र धूप वाले बगीचे में साथ फूल लगा रहे हैं।",
    act_8_tag: "खाना बनाना",
    act_8_title: "साथ में सरल खाना बनाना",
    act_8_alt: "दो महिलाएँ रोशन रसोई में साथ मिलकर सरल खाना बना रही हैं।",
    act_9_tag: "रचनात्मक समय",
    act_9_title: "कला, शिल्प और रचनात्मकता",
    act_9_alt: "एक कॉलेज छात्र और महिला साथ में रंगीन कला बना रहे हैं।",
    act_10_tag: "खेल का समय",
    act_10_title: "सबके लिए बोर्ड गेम",
    act_10_alt: "अलग-अलग उम्र के दोस्त मुस्कुराते हुए साथ बोर्ड गेम खेल रहे हैं।",
    act_11_tag: "संगीत",
    act_11_title: "साथ में संगीत सीखना",
    act_11_alt: "एक कॉलेज छात्र बच्चे को गिटार बजाना सीखने में मार्गदर्शन कर रहा है।",

    // Services overview
    services_badge: "प्रस्तावित सेवाएँ",
    services_title: "आपकी ज़रूरत के अनुसार व्यावहारिक मदद",
    services_intro:
      "TASKDO उन लोगों और परिवारों को 18+ कॉलेज छात्रों से दोस्ताना, रोज़मर्रा की मदद दिलाने की योजना रखता है जिन्हें अतिरिक्त सहारे की ज़रूरत है।",
    service_1_title: "खरीदारी और आस-पास के काम",
    service_1_desc:
      "किराने का सामान लाएँ, रोज़मर्रा की ज़रूरतें खरीदें या पास के कामों में मदद पाएँ।",
    service_2_title: "फ़ोन और डिजिटल मदद",
    service_2_desc:
      "अपनी गति से फ़ोन, ऐप, वीडियो कॉल या रोज़मर्रा की तकनीक चलाना सीखें।",
    service_3_title: "सीखना और पढ़ाई",
    service_3_desc:
      "पढ़ने, होमवर्क और सीखने की गतिविधियों में दोस्ताना मदद पाएँ। बच्चों की मदद के समय माता-पिता या अभिभावक शामिल हों।",
    service_4_title: "सैर और साथ",
    service_4_desc:
      "आराम से टहलें, बातचीत करें या दिन में किसी का साथ पाएँ।",
    service_5_title: "शौक और खेल",
    service_5_desc:
      "किताब पढ़ें, शतरंज या बोर्ड गेम खेलें, कला बनाएँ या पसंदीदा शौक में समय बिताएँ।",
    service_6_title: "परिवार के लिए लचीली मदद",
    service_6_desc:
      "अपने घर के लिए उपयुक्त मुलाक़ात का समय और रोज़मर्रा का काम चुनें, स्पष्ट उम्मीदों के साथ।",

    // Split-door audience switcher
    portal_badge: "दो पक्ष, एक मंच",
    portal_title: "मदद चाहने वाले सभी लोगों और मदद देने वाले 18+ छात्रों के लिए",
    portal_intro:
      "लॉन्च से पहले देखने के लिए नीचे चुनें कि {BRAND_NAME} आपके लिए कैसे काम करने की योजना रखता है।",
    portal_tab_family: "लोगों और परिवारों के लिए",
    portal_tab_student: "कॉलेज छात्रों (18+) के लिए",
    portal_family_title: "अपने प्रियजनों के लिए रोज़मर्रा की मदद",
    portal_family_desc:
      "रोज़मर्रा के कामों, सीखने या साथ के लिए किसी महिला, पुरुष, बच्चे या परिवार के सदस्य की मदद हेतु पास के कॉलेज छात्र (18+) को घंटे या दिन के हिसाब से बुलाएँ। बच्चों के लिए माता-पिता या अभिभावक की भागीदारी होनी चाहिए।",
    portal_family_p1: "मुलाक़ात शुरू और समाप्त होने की स्पष्ट पुष्टि",
    portal_family_p2: "किराना, फ़ोन और ऐप से जुड़े रोज़मर्रा के कामों में मदद",
    portal_family_p3: "नकद, कार्ड, PIN या OTP को छूना या सँभालना नहीं",
    portal_family_cta: "मदद वेटलिस्ट से जुड़ें",
    portal_student_title: "अपने कैंपस के पास सार्थक और लचीली मदद",
    portal_student_desc:
      "अपने समुदाय के लोगों — महिलाओं, पुरुषों या बच्चों — की रोज़मर्रा के कामों, सीखने या साझा शौक में कुछ घंटे मदद करें, हर मुलाक़ात के लिए स्पष्ट उम्मीदों के साथ।",
    portal_student_p1: "भारत में 18 वर्ष या अधिक उम्र के कॉलेज छात्रों के लिए",
    portal_student_p2: "घंटे या दिन के हिसाब से लचीला समय",
    portal_student_p3: "सरल रोज़मर्रा के काम, कोई नर्सिंग या उठाना नहीं",
    portal_student_cta: "छात्र वेटलिस्ट से जुड़ें",

    // Timeline
    timeline_label: "उदाहरण मुलाक़ात",
    timeline_title: "एक मुलाक़ात, घंटे के हिसाब से",
    timeline_intro:
      "हर मुलाक़ात उस व्यक्ति की ज़रूरतों के अनुसार होगी जिसकी मदद की जा रही है। यहाँ दो घंटे का एक सरल उदाहरण है।",
    timeline_duration: "2 घंटे का उदाहरण · 5 स्पष्ट चरण",
    timeline_1_time: "10:00",
    timeline_1_title: "छात्र पहुँचता है और परिवार पुष्टि करता है",
    timeline_1_desc:
      "छात्र घर पहुँचता है और परिवार मुलाक़ात शुरू होने की पुष्टि करता है।",
    timeline_2_time: "10:15",
    timeline_2_title: "साथ में खरीदारी",
    timeline_2_desc:
      "रोज़मर्रा की चीज़ों के लिए पास के बाज़ार या किराना दुकान तक आराम से जाना।",
    timeline_3_time: "11:15",
    timeline_3_title: "फ़ोन या ऐप में मदद",
    timeline_3_desc:
      "मैसेज, फ़ोटो, वीडियो कॉल या फ़ोन की रोज़मर्रा की सेटिंग साथ मिलकर समझना।",
    timeline_4_time: "11:45",
    timeline_4_title: "चाय और शतरंज का खेल",
    timeline_4_desc:
      "बिना जल्दबाज़ी के बातचीत, चाय और पसंद के शौक या बोर्ड गेम के लिए समय।",
    timeline_5_time: "12:00",
    timeline_5_title: "मुलाक़ात समाप्त और परिवार को छोटा नोट",
    timeline_5_desc:
      "दोनों पक्ष मुलाक़ात समाप्त करते हैं और परिवार को मुलाक़ात का संक्षिप्त विवरण मिलता है।",
    timeline_footnote:
      "यह केवल एक उदाहरण है। असली समय और गतिविधियाँ इस बात पर निर्भर करेंगी कि आपका परिवार क्या चाहता है।",

    // Help / Will not
    scope_badge: "स्पष्ट सीमाएँ",
    scope_title: "छात्र किन कामों में मदद करेंगे, और किनमें नहीं",
    scope_intro:
      "हम चाहते हैं कि पहले ही दिन से परिवारों और छात्रों, दोनों के लिए उम्मीदें साफ़ रहें।",
    scope_yes_title: "छात्र इन कामों में मदद करेंगे",
    scope_yes_1: "खरीदारी और पास के रोज़मर्रा के छोटे काम",
    scope_yes_2: "फ़ोन, ऐप और वीडियो कॉल में मदद",
    scope_yes_3: "साथ, टहलना और दोस्ताना बातचीत",
    scope_yes_4: "शौक, किताब पढ़ना, शतरंज और खेल",
    scope_no_title: "छात्र ये काम नहीं करेंगे",
    scope_no_1: "कोई डॉक्टरी देखभाल, नर्सिंग या इंजेक्शन नहीं",
    scope_no_2: "दवाइयाँ देना या उनकी ज़िम्मेदारी लेना नहीं",
    scope_no_3: "नहलाना, उठाना या व्यक्तिगत देखभाल नहीं",
    scope_no_4: "नकद, कार्ड, PIN या OTP को छूना या सँभालना नहीं",

    // How it will work
    steps_badge: "सरल प्रक्रिया",
    steps_title: "यह कैसे काम करेगा",
    steps_intro:
      "हम परिवारों और कॉलेज छात्रों के लिए इस प्रस्तावित प्रक्रिया को सरल रख रहे हैं।",
    step_1_title: "पंजीकरण करें",
    step_1_desc: "वेटलिस्ट फ़ॉर्म पर अपनी बुनियादी जानकारी और रुचि साझा करें।",
    step_2_title: "सत्यापन हो",
    step_2_desc: "मुलाक़ातें शुरू होने से पहले प्रतिभागी हमारी प्रस्तावित जाँच पूरी करेंगे।",
    step_3_title: "बुक करें",
    step_3_desc: "आपको जिस रोज़मर्रा की मदद की ज़रूरत हो, उसके लिए घंटे या दिन का समय चुनें।",
    step_4_title: "आने की पुष्टि करें",
    step_4_desc: "मुलाक़ात शुरू होते समय छात्र और परिवार दोनों पुष्टि करते हैं।",
    step_5_title: "फ़ीडबैक दें",
    step_5_desc: "मुलाक़ात के बाद अपना अनुभव बताएँ ताकि हम सेवा बेहतर बना सकें।",

    // Planned safety measures
    safety_label: "प्रस्तावित, अभी चालू नहीं",
    safety_title: "प्रस्तावित सुरक्षा उपाय",
    safety_disclaimer:
      "ये सभी सुविधाएँ अभी योजना में हैं और चालू नहीं हैं। कोई भी सेवा पूरी सुरक्षा की गारंटी नहीं दे सकती। लॉन्च से पहले हम हर प्रस्तावित उपाय की जानकारी स्पष्ट रूप से साझा करेंगे।",
    safety_tag: "प्रस्तावित",
    safety_1_title: "पहचान और कॉलेज जाँच",
    safety_1_desc: "मुलाक़ातों से पहले भाग लेने वाले छात्रों (18+) की प्रस्तावित पहचान और कॉलेज जाँच।",
    safety_2_title: "दो-तरफ़ा चेक-इन",
    safety_2_desc: "मुलाक़ात शुरू और समाप्त होने पर छात्र और परिवार दोनों की प्रस्तावित पुष्टि।",
    safety_3_title: "SOS बटन",
    safety_3_desc: "यदि मुलाक़ात के दौरान मदद की ज़रूरत हो, तो संपर्कों को सूचित करने के लिए प्रस्तावित SOS बटन।",
    safety_4_title: "परिवार को अपडेट",
    safety_4_desc: "परिवार को यह बताने के लिए प्रस्तावित छोटे अपडेट कि मुलाक़ात कब शुरू और समाप्त हुई।",

    // Partners section (index.html)
    partners_badge: "आने वाले साझेदार",
    partners_title: "अपने समुदाय के साथ आगे बढ़ते हुए",
    partners_intro:
      "हम भारत भर के कॉलेजों, मोहल्लों के समूहों और स्थानीय स्थानों के साथ शुरुआती बातचीत शुरू कर रहे हैं जो हमारे साथ {BRAND_NAME} को आकार देना चाहते हैं।",
    partner_1_title: "कॉलेज और कैंपस",
    partner_1_desc:
      "स्टूडेंट सेल, NSS क्लब और कैंपस समितियाँ जो 18+ छात्रों को पास की सार्थक मुलाक़ातों से जोड़ती हैं।",
    partner_2_title: "हाउसिंग सोसाइटी और RWA",
    partner_2_desc:
      "रेज़िडेंट कमेटियाँ जो अपने मोहल्ले के परिवारों को भरोसेमंद रोज़मर्रा की मदद से परिचित कराएँ।",
    partner_3_title: "वरिष्ठ और शौक क्लब",
    partner_3_desc:
      "सुबह की सैर, किताब पढ़ने के समूह और सामुदायिक क्लब जहाँ अपनापन पहले से बसता है।",
    partner_4_title: "स्थानीय दुकानें और स्थान",
    partner_4_desc:
      "किताब की दुकानें, कैफ़े, बाज़ार और स्वागत करने वाले स्थानीय केंद्र जो पीढ़ियों को जोड़ते हैं।",
    partners_slots_title: "जिन संस्थानों और समूहों के साथ हम जुड़ना चाहते हैं",
    partners_slots_sub: "भारत के 30 प्रेरणादायक विश्वविद्यालय, क्लब और समुदाय",
    partners_open_all: "हम किसी भी ऐसे व्यक्ति या संस्थान के साथ साझेदारी के लिए खुले हैं जो हमारे साथ काम करने का इच्छुक हो।",
    partners_wishlist_note:
      "यह केवल आकांक्षी सूची है — ये नाम उन संस्थानों, छात्र क्लबों और समुदायों के हैं जिनके साथ हम भविष्य में सहयोग करना चाहते हैं; ये वर्तमान साझेदार या अनुमोदन नहीं हैं।",
    wp_type_univ: "विश्वविद्यालय",
    wp_type_club: "छात्र क्लब",
    wp_type_comm: "समुदाय",
    partner_slot_1: "आपका कॉलेज यहाँ",
    partner_slot_2: "आपकी सोसाइटी यहाँ",
    partner_slot_3: "आपका क्लब यहाँ",
    partner_slot_4: "आपका समुदाय यहाँ",
    partners_cta_work: "हमारे साथ जुड़ें",
    partners_cta_students: "छात्र पेज देखें",

    // Students page
    st_eyebrow: "कॉलेज छात्रों (18+) के लिए",
    st_title: "आपके खाली घंटे किसी का",
    st_title_accent: "दिन खुशनुमा बना सकते हैं।",
    st_lead:
      "पास के लोगों और परिवारों की खरीदारी, स्मार्टफोन, टहलने, सीखने या शतरंज के खेल में मदद करें — स्पष्ट उम्मीदें, नज़दीकी इलाके और लचीला समय।",
    st_cta_primary: "छात्र वेटलिस्ट से जुड़ें",
    st_cta_secondary: "अपनी पसंद चुनें",
    st_cta_calc: "अनुमान कैलकुलेटर",
    calc_badge: "इंटरैक्टिव कैलकुलेटर",
    calc_title: "समय, काम और वाहन से अनुमान देखें",
    calc_intro:
      "घंटे चुनें, काम का प्रकार तय करें और सफ़र का माध्यम चुनें ताकि एक उदाहरणात्मक अनुमान दिख सके। अंतिम दरें लॉन्च से पहले तय की जाएँगी।",
    calc_step_time: "प्रति मुलाक़ात समय",
    calc_preset_1: "1 घंटा",
    calc_preset_2: "2 घंटे",
    calc_preset_4: "4 घंटे",
    calc_preset_8: "पूरा दिन (8 घंटे)",
    calc_step_work: "काम का प्रकार",
    calc_w_walks: "सैर और बातचीत",
    calc_w_errands: "खरीदारी और काम",
    calc_w_tech: "टेक और फ़ोन",
    calc_w_hobbies: "शतरंज और शौक",
    calc_w_home: "रसोई और बाग़बानी",
    calc_w_learning: "पढ़ना और अध्ययन",
    calc_step_vehicle: "उपयोग किया गया वाहन",
    calc_v_walk: "पैदल",
    calc_v_cycle: "साइकिल",
    calc_v_bus: "बस / मेट्रो",
    calc_v_scooter: "स्कूटर / बाइक",
    calc_v_car: "कार",
    calc_distance_label: "आने-जाने की दूरी",
    calc_step_visits: "महीने में मुलाक़ातें",
    calc_summary_badge: "केवल अनुमान · वास्तविक नहीं*",
    calc_warn_title: "यह वास्तविक मूल्य नहीं है — केवल एक अनुमान है",
    calc_warn_body:
      "ये आँकड़े केवल यह समझने के लिए हैं कि समय, काम का प्रकार, वाहन और दूरी जैसे कई कारकों के आधार पर अनुमान कैसे बदल सकता है। वास्तविक मूल्य अभी तय नहीं हुए हैं।",
    calc_total_label: "प्रति मुलाक़ात उदाहरणात्मक अनुमान",
    calc_disclaimer:
      "*केवल अनुमान — यह वास्तविक मूल्य नहीं है। यह सिर्फ़ दिखाता है कि समय, काम, वाहन, दूरी और अन्य कारकों से कुल अनुमान कैसे बदल सकता है।",
    calc_hr_singular: "घंटा",
    calc_hr_plural: "घंटे",
    calc_visit_singular: "मुलाक़ात",
    calc_visit_plural: "मुलाक़ातें",
    calc_monthly_prefix: "मासिक",
    calc_flat_suffix: "नियत*",
    st_collage_1: "फ़ोन और टेक मदद",
    st_collage_2: "चाय और शतरंज",
    st_collage_3: "बाज़ार के काम",

    st_vibe_badge: "इंटरैक्टिव झलक",
    st_vibe_title: "चुनिए आपको किस तरह की मुलाक़ातें पसंद आएँगी",
    st_vibe_intro:
      "{BRAND_NAME} लॉन्च होने पर एक सामान्य मुलाक़ात कैसी लग सकती है — देखने के लिए नीचे कोई रुचि चुनें।",
    st_vibe_chip_tech: "टेक और फ़ोन",
    st_vibe_chip_errands: "खरीदारी और छोटे काम",
    st_vibe_chip_walks: "सैर और बातचीत",
    st_vibe_chip_chess: "शतरंज और शौक",
    st_vibe_chip_learning: "पढ़ना और सीखना",
    st_vibe_chip_home: "रसोई और बाग़बानी",

    st_why_badge: "छात्र क्यों जुड़ते हैं",
    st_why_title: "कॉलेज जीवन के हिसाब से बनाया गया",
    st_why_intro:
      "हम चाहते हैं कि हर मुलाक़ात सम्मानजनक, उपयोगी और आपकी पढ़ाई के साथ आसानी से फिट होने वाली हो।",
    st_why_1_title: "क्लास के समय के अनुकूल",
    st_why_1_desc: "घंटे या दिन के हिसाब से प्रस्तावित लचीला समय — परीक्षाओं के बीच कोई कठोर शिफ़्ट नहीं।",
    st_why_2_title: "आपके मोहल्ले के पास",
    st_why_2_desc: "नज़दीकी इलाकों पर ध्यान, ताकि आपका समय सफ़र में नहीं बल्कि मदद करने में लगे।",
    st_why_3_title: "सच्चे जीवन कौशल",
    st_why_3_desc: "अलग-अलग पीढ़ियों के साथ जुड़ते हुए धैर्य, संवाद और अपनापन सीखें।",
    st_why_4_title: "स्पष्ट सीमाएँ",
    st_why_4_desc: "हर मुलाक़ात का काम पहले से तय होगा — दोस्ताना रोज़मर्रा के काम, बिना किसी उलझन के।",

    st_journey_badge: "आपका सफ़र",
    st_journey_title: "वेटलिस्ट से पहली मुलाक़ात तक",
    st_journey_intro: "18+ छात्रों के लिए हम यह सरल प्रक्रिया बनाने की योजना रख रहे हैं।",
    st_j1_title: "वेटलिस्ट से जुड़ें",
    st_j1_desc: "अपना नाम, फ़ोन, इलाका और रुचियाँ साझा करें। यह निःशुल्क है और एक मिनट लगता है।",
    st_j2_title: "प्रस्तावित जाँच पूरी करें",
    st_j2_desc: "मुलाक़ातें शुरू होने से पहले छात्र प्रस्तावित पहचान और कॉलेज जाँच पूरी करेंगे।",
    st_j3_title: "पसंदीदा मुलाक़ात चुनें",
    st_j3_desc: "अपने समय और पसंद के अनुसार रोज़मर्रा की गतिविधियाँ चुनें।",
    st_j4_title: "मिलें और फ़ीडबैक दें",
    st_j4_desc: "पहुँचने की पुष्टि करें, अच्छा समय बिताएँ और अनुभव साझा करें।",

    st_faq_title: "छात्रों के आम सवाल",
    st_faq_q1: "क्या पहले से कोई अनुभव ज़रूरी है?",
    st_faq_a1:
      "किसी औपचारिक अनुभव की ज़रूरत नहीं — बस अपनापन, धैर्य और फ़ोन, छोटे कामों या बातचीत में मदद करने की इच्छा।",
    st_faq_q2: "क्या मैं चुन सकता/सकती हूँ कि किन कामों में मदद करूँ?",
    st_faq_a2:
      "यही हमारी योजना है। लॉन्च पर आप अपनी रुचियाँ — जैसे टेक मदद, शतरंज या सैर — बता सकेंगे ताकि सही मिलान हो।",
    st_faq_q3: "क्या वेटलिस्ट में जुड़ना निःशुल्क है?",
    st_faq_a3:
      "हाँ। वेटलिस्ट में जुड़ना पूरी तरह निःशुल्क है और इससे आप किसी मुलाक़ात के लिए बाध्य नहीं होते।",

    st_cta_title: "पहली टोली का हिस्सा बनने के लिए तैयार हैं?",
    st_cta_sub:
      "आज ही निःशुल्क छात्र वेटलिस्ट से जुड़ें — या किसी कॉलेज क्लब से हैं तो हमारे साथ मिलकर काम करें।",
    st_cta_partner: "कॉलेज क्लब चलाते हैं?",

    // Work with us page
    ww_eyebrow: "सहयोग और साझेदारी",
    ww_title: "आइए मिलकर रोज़मर्रा का",
    ww_title_accent: "अपनापन बनाएँ।",
    ww_lead:
      "हम शुरुआत में हैं और भारत में ज़मीन से {BRAND_NAME} बना रहे हैं। अगर आप छात्रों, परिवारों या मज़बूत मोहल्लों की परवाह करते हैं, तो हम आपसे बात करना चाहेंगे।",
    ww_cta_primary: "अपना परिचय संदेश बनाएँ",
    ww_cta_secondary: "contact@taskdo.in पर ईमेल करें",
    ww_hero_c1_title: "ईमानदार शुरुआत",
    ww_hero_c1_desc: "कोई बढ़ा-चढ़ाकर बताए आँकड़े नहीं — बस एक विचार जिसे हम सच्चे लोगों के साथ आकार देना चाहते हैं।",
    ww_hero_c2_title: "स्थानीय पायलट पहले",
    ww_hero_c2_desc: "हर मोहल्ले से शुरुआत, उन समुदायों के साथ जो अपने लोगों को सबसे बेहतर जानते हैं।",
    ww_hero_c3_title: "नए विचारों का स्वागत",
    ww_hero_c3_desc: "कैंपस सत्र, सप्ताहांत शौक मिलन, सोसाइटी पायलट या फ़ीडबैक — अपना विचार साझा करें।",

    ww_ways_badge: "साथ काम करने के तरीके",
    ww_ways_title: "हमारे साथ कैसे जुड़ें",
    ww_ways_intro: "चाहे आप किसी समूह का हिस्सा हों या व्यक्तिगत रूप से जुड़ना चाहें, यहाँ सबके लिए जगह है।",
    ww_way_1_title: "कैंपस और कॉलेज साझेदारी",
    ww_way_1_desc: "जागरूकता सत्र आयोजित करें, छात्र क्लबों के साथ वेटलिस्ट साझा करें, या छात्रों की ज़रूरतें समझने में मदद करें।",
    ww_way_2_title: "हाउसिंग सोसाइटी और RWA",
    ww_way_2_desc: "बड़े लॉन्च से पहले अपनी सोसाइटी में परिवारों के साथ एक छोटे पायलट की संभावना पर बात करें।",
    ww_way_3_title: "स्थानीय और शौक क्लब",
    ww_way_3_desc: "चाय के साथ बातचीत, फ़ोन मदद मेज़, पठन समूह या शतरंज दोपहर जैसे मिलन साथ आयोजित करें।",
    ww_way_4_title: "बिल्डर, डिज़ाइनर और स्थानीय साथी",
    ww_way_4_desc: "विचार साझा करना चाहते हैं, प्रोटोटाइप आज़माना चाहते हैं, या अपने इलाके में {BRAND_NAME} लाना चाहते हैं? संपर्क करें।",

    ww_builder_badge: "त्वरित संदेश निर्माता",
    ww_builder_title: "10 सेकंड में बातचीत शुरू करें",
    ww_builder_intro:
      "चुनें कि आप कौन हैं और कैसे जुड़ना चाहते हैं — हम WhatsApp या Gmail के लिए एक दोस्ताना संदेश तैयार कर देंगे।",
    ww_step_1_label: "1. आप कौन हैं?",
    ww_step_2_label: "2. किस बात में रुचि है?",
    ww_role_college: "कॉलेज / कैंपस क्लब",
    ww_role_rwa: "हाउसिंग सोसाइटी / RWA",
    ww_role_club: "वरिष्ठ / शौक क्लब",
    ww_role_shop: "स्थानीय व्यवसाय / कैफ़े",
    ww_role_builder: "व्यक्तिगत / स्वयंसेवक",
    ww_goal_pilot: "मेरे इलाके में शुरू करें",
    ww_goal_session: "परिचय सत्र आयोजित करें",
    ww_goal_codesign: "विचार और सुझाव साझा करें",
    ww_goal_spread: "बात आगे पहुँचाएँ",
    ww_preview_title: "भेजने के लिए तैयार संदेश",
    ww_preview_sub: "किसी फ़ॉर्म की ज़रूरत नहीं — नीचे से सीधे WhatsApp या Gmail खोलें।",
    ww_send_wa: "WhatsApp पर भेजें",
    ww_send_gmail: "Gmail में खोलें",
    ww_copy_btn: "संदेश कॉपी करें",
    ww_copied: "क्लिपबोर्ड पर कॉपी हो गया! जहाँ चाहें पेस्ट करें।",
    ww_copy_fail: "अपने-आप कॉपी नहीं हो सका — कृपया ऊपर का पाठ चुनकर कॉपी करें।",

    ww_process_badge: "आगे क्या होगा",
    ww_process_title: "सरल, आत्मीय और बिना किसी दबाव के",
    ww_p1_title: "नमस्ते कहें",
    ww_p1_desc: "अपना और अपने मोहल्ले या समूह का छोटा परिचय WhatsApp या ईमेल से भेजें।",
    ww_p2_title: "दोस्ताना बातचीत",
    ww_p2_desc: "हम लक्ष्यों, समय और स्थानीय ज़रूरतों पर एक छोटी और ईमानदार बातचीत करेंगे।",
    ww_p3_title: "साथ मिलकर शुरुआत",
    ww_p3_desc: "एक छोटे कदम से शुरू करें — एक मिलन, वेटलिस्ट साझा करना या स्थानीय पायलट।",

    ww_cta_title: "जानना चाहते हैं मुलाक़ातें कैसी होंगी?",
    ww_cta_sub: "मुख्य पेज देखें या कॉलेज छात्रों के लिए बनाया गया विशेष पेज एक्सप्लोर करें।",
    ww_cta_home: "होम पेज देखें",
    ww_cta_students: "छात्र पेज देखें",

    // About / Our Story page
    ab_eyebrow: "जल्द आ रहा है · हमारी कहानी",
    ab_hero_title: "हर उम्र के लिए मदद,",
    ab_hero_accent: "बुज़ुर्गों को पहले रखते हुए।",
    ab_hero_lead:
      "TaskDo उन लोगों को जिनके पास समय और कौशल है — कॉलेज छात्रों से जोड़ने के लिए बनाया जा रहा है, सुरक्षा, भरोसे और सच्चे अपनेपन के साथ।",
    ab_jump_idea: "हमारा मिशन",
    ab_jump_vision: "हमारा दृष्टिकोण",
    ab_jump_founder: "संस्थापक से मिलें",
    ab_orb_elders: "बुज़ुर्ग पहले",
    ab_orb_students: "18+ छात्र",
    ab_orb_parents: "कामकाजी माता-पिता",
    ab_orb_women: "महिलाएँ",
    ab_orb_men: "पुरुष",
    ab_orb_child: "बालक",
    ab_orb_kids: "बच्चे",

    ab_idea_badge: "हमारा मिशन",
    ab_idea_title: "हमारा मिशन",
    ab_idea_p1:
      "कभी न कभी हर किसी को मदद के एक हाथ की ज़रूरत होती है: एक बच्चे को, कामकाजी माता-पिता को, व्यस्त दिनचर्या वाली महिला या पुरुष को, या अकेले रहने वाले किसी बुज़ुर्ग को।",
    ab_idea_p2:
      "TaskDo उन लोगों को कॉलेज छात्रों से जोड़ने के लिए बनाया जा रहा है जिनके पास समय और कौशल है। आप खरीदारी, छोटे कामों, देखभाल सहयोग, साथ या सीखने के लिए घंटे या दिन के हिसाब से छात्र को बुक कर सकेंगे। छात्र सार्थक काम से कमाई करेंगे और अपने शौक व कौशल साझा कर सकेंगे।",
    ab_idea_focus:
      "हमारा मुख्य ध्यान बुज़ुर्गों पर है, क्योंकि समय पर मिली थोड़ी-सी मदद उनके रोज़मर्रा के जीवन में बड़ा फ़र्क ला सकती है।",
    ab_coming_soon: "जल्द आ रहा है।",
    ab_who_elders_t: "अकेले रहने वाले बुज़ुर्ग",
    ab_who_elders_d: "हमारा मुख्य ध्यान — समय पर मिली आत्मीय मदद जो हर दिन आसान बनाए।",
    ab_who_parents_t: "कामकाजी माता-पिता",
    ab_who_parents_d: "व्यस्त हफ़्तों में मदद का एक भरोसेमंद सहारा।",
    ab_who_adults_t: "व्यस्त दिनचर्या",
    ab_who_adults_d: "काम, घर और रोज़मर्रा की ज़िम्मेदारियाँ सँभाल रहे लोगों के लिए सहारा।",
    ab_who_children_t: "बच्चे",
    ab_who_children_d: "सीखना और शौक — बुकिंग माता-पिता या अभिभावक द्वारा।",

    ab_vision_badge: "हमारा दृष्टिकोण",
    ab_vision_headline: "हर उम्र के लिए मदद, बुज़ुर्गों को पहले रखते हुए।",
    ab_vision_body:
      "हम चाहते हैं कि TaskDo मदद चाहने वाले लोगों और मदद देने के लिए तैयार छात्रों के बीच एक भरोसेमंद सेतु बने। सुरक्षा और भरोसा हमारे मंच की नींव होंगे, ख़ासकर बुज़ुर्गों और बच्चों के लिए। बच्चों के लिए बुकिंग माता-पिता या अभिभावक द्वारा की जाएगी।",
    ab_br_left_t: "मदद चाहने वाले लोग",
    ab_br_left_d: "बुज़ुर्ग, कामकाजी माता-पिता, व्यस्त वयस्क और बच्चे (अभिभावक द्वारा बुकिंग)।",
    ab_br_center: "सुरक्षा और भरोसा",
    ab_br_right_t: "कॉलेज छात्र (18+)",
    ab_br_right_d: "सार्थक काम से कमाई करने और अपने शौक व कौशल साझा करने के लिए तैयार।",

    ab_founder_badge: "नेतृत्व",
    ab_founder_heading: "संस्थापक से मिलें",
    ab_founder_alt: "पूनम चौकसे, संस्थापक TaskDo",
    ab_founder_name: "पूनम चौकसे",
    ab_founder_role: "संस्थापक, TaskDo",
    ab_founder_p1:
      "पूनम चौकसे TaskDo में IT का मज़बूत अनुभव लेकर आती हैं। वे मदद चाहने वाले लोगों को उन कॉलेज छात्रों से जोड़ने की पहल का नेतृत्व कर रही हैं जिनके पास समय और कौशल है।",
    ab_founder_p2:
      "उनका दृष्टिकोण एक ऐसे मंच का है जो हर उम्र के लिए खुला हो — बच्चों से लेकर कामकाजी वयस्कों और माता-पिता तक, बुज़ुर्गों पर विशेष ध्यान के साथ। TaskDo के ज़रिए उनका लक्ष्य रोज़मर्रा की मदद को आसान बनाना और छात्रों को कमाने व आगे बढ़ने का अवसर देना है।",
    ab_founder_quote:
      "हर किसी को कभी न कभी मदद की ज़रूरत होती है। TaskDo उसी मदद को आसान बनाने का हमारा प्रयास है — अपने बुज़ुर्गों से शुरुआत करते हुए।",

    ab_cta_title: "पहले दिन से इस सफ़र का हिस्सा बनें।",
    ab_cta_sub:
      "परिवार या छात्र के रूप में वेटलिस्ट से जुड़ें, या हमारे साथ मिलकर TaskDo बनाने के लिए संपर्क करें।",

    // Coming soon
    soon_badge: "आने वाली सुविधाएँ",
    soon_title: "जल्द आ रहा है",
    soon_intro:
      "शुरुआत के बाद हम ये अतिरिक्त सुविधाएँ बनाने की योजना बना रहे हैं:",
    soon_1_title: "परिवार खाता",
    soon_1_desc: "लोगों और परिवारों के लिए बुकिंग और मुलाक़ात के नोट्स देखने की सरल जगह।",
    soon_2_title: "फ़ोन या WhatsApp से बुकिंग",
    soon_2_desc: "पूरी वेबसाइट या ऐप के बिना मुलाक़ात का अनुरोध करने का विकल्प।",
    soon_3_title: "शौक और कौशल साझा करना",
    soon_3_desc: "संगीत, पढ़ना, बाग़वानी या शतरंज जैसी साझा रुचियों के आधार पर मिलान।",

    // FAQ
    faq_badge: "सवाल-जवाब",
    faq_title: "आम सवाल",
    faq_q1: "यह कब शुरू होगा?",
    faq_a1:
      "हमने अभी लॉन्च की कोई तारीख़ तय नहीं की है। यह पेज सिर्फ़ विचार साझा करने और वेटलिस्ट रुचि इकट्ठा करने के लिए है। शुरू होने के लिए तैयार होने पर हम वेटलिस्ट में शामिल लोगों से संपर्क करेंगे।",
    faq_q2: "कौन जुड़ सकता है?",
    faq_a2:
      "रोज़मर्रा की गैर-चिकित्सीय मदद चाहने वाली महिलाएँ, पुरुष, बच्चे (माता-पिता या अभिभावक की भागीदारी के साथ) और परिवार, साथ ही भारत में 18 वर्ष या उससे अधिक उम्र के कॉलेज छात्र जो यह मदद देना चाहते हैं।",
    faq_q3: "छात्र क्या नहीं कर सकते?",
    faq_a3:
      "छात्र कोई भी डॉक्टरी या नर्सिंग काम नहीं करेंगे — न इंजेक्शन, न दवाइयाँ, न नहलाना या उठाना। वे नकद, बैंक कार्ड, PIN या OTP भी नहीं सँभालेंगे।",
    faq_q4: "क्या वेटलिस्ट में जुड़ने का कोई शुल्क है?",
    faq_a4:
      "नहीं। वेटलिस्ट में जुड़ना निःशुल्क है और इससे आप किसी बुकिंग या काम के लिए बाध्य नहीं होते।",

    // Closing CTA banner
    cta_title: "दिलचस्पी है? निःशुल्क वेटलिस्ट से जुड़ें।",
    cta_subtext:
      "आज ही अपनी रुचि दर्ज करें — {BRAND_NAME} लॉन्च के लिए तैयार होने पर हम आपसे संपर्क करेंगे।",

    // Footer
    footer_status:
      "अभी लॉन्च नहीं हुआ है। मदद चाहने वाले लोगों और परिवारों तथा मदद देने वाले कॉलेज छात्रों (18+) के लिए वेटलिस्ट खुली है।",
    footer_whatsapp_label: "WhatsApp पर संदेश भेजें",
    footer_whatsapp_placeholder: "WhatsApp (WHATSAPP_NUMBER)",
    footer_email_label: "हमें ईमेल करें",
    footer_privacy_note:
      "यह वेबसाइट किसी एनालिटिक्स या ट्रैकिंग कुकी का उपयोग नहीं करती।",
    footer_privacy_link: "हमारी ड्राफ्ट गोपनीयता सूचना पढ़ें",
    mf_tagline: "हर उम्र के लिए मदद, बुज़ुर्गों को पहले रखते हुए।",
    mf_desc: "कभी न कभी हर किसी को मदद की ज़रूरत होती है। TaskDo आपको पास के 18+ कॉलेज छात्रों से जोड़ता है।",
    mf_app_label: "TaskDo ऐप — जल्द आ रहा है",
    mf_store_sub: "जल्द उपलब्ध",
    mf_col_you: "आपके लिए",
    mf_col_students: "छात्रों के लिए",
    mf_col_partners: "साझेदार",
    mf_col_company: "कंपनी",
    mf_col_policies: "नीतियाँ",
    mf_boundaries: "स्पष्ट सीमाएँ",
    mf_vibe: "अपनी पसंद चुनें",
    mf_calc: "अनुमान कैलकुलेटर",
    mf_student_wl: "छात्र वेटलिस्ट",
    mf_intro_builder: "बातचीत शुरू करें",
    mf_privacy_short: "गोपनीयता सूचना",
    mf_cookies: "कोई ट्रैकिंग कुकी नहीं",
    mf_copyright: "© 2026 TASKDO · अभी लॉन्च नहीं हुआ है। भारत में स्नेह से निर्मित।",

    // Privacy page
    privacy_draft_banner:
      "ड्राफ्ट — सार्वजनिक लॉन्च से पहले क़ानूनी समीक्षा ज़रूरी है। यह पाठ हमारी प्रस्तावित वेटलिस्ट प्रक्रिया को सरल भाषा में बताता है।",
    privacy_title: "गोपनीयता सूचना",
    privacy_intro:
      "यह सूचना बताती है कि {BRAND_NAME} वेटलिस्ट फ़ॉर्म क्या जानकारी लेता है, हम यह क्यों माँगते हैं, यह कहाँ सुरक्षित रखी जाती है, और आप इसे हटवाने का अनुरोध कैसे कर सकते हैं।",
    privacy_s1_title: "वेटलिस्ट फ़ॉर्म क्या जानकारी लेता है",
    privacy_s1_intro: "वेटलिस्ट में जुड़ने पर फ़ॉर्म ये जानकारियाँ माँगता है:",
    privacy_s1_item1: "आपका नाम",
    privacy_s1_item2: "आपका फ़ोन नंबर",
    privacy_s1_item3: "आपका इलाका या मोहल्ला",
    privacy_s1_item4: "आपकी रुचि (रोज़मर्रा की मदद चाहना या छात्र के रूप में जुड़ना)",
    privacy_s2_title: "हम यह जानकारी क्यों लेते हैं",
    privacy_s2_body:
      "हम यह जानकारी केवल यह समझने के लिए लेते हैं कि किन इलाकों में परिवारों और छात्रों की रुचि है, और {BRAND_NAME} लॉन्च के लिए तैयार होने पर आपसे संपर्क करने के लिए। हम आपकी जानकारी नहीं बेचते।",
    privacy_s3_title: "यह कहाँ सुरक्षित रखी जाती है",
    privacy_s3_body:
      "वेटलिस्ट के उत्तर Google Forms में लिए और सुरक्षित रखे जाते हैं। उस स्टोरेज पर Google की अपनी शर्तें और गोपनीयता नीति भी लागू होती हैं। इस वेबसाइट का अपना कोई डेटाबेस, लॉगिन या भुगतान सिस्टम नहीं है।",
    privacy_s4_title: "कुकी और एनालिटिक्स",
    privacy_s4_body:
      "यह वेबसाइट एनालिटिक्स टूल, विज्ञापन स्क्रिप्ट या ट्रैकिंग कुकी का उपयोग नहीं करती। चुनी गई थीम इस ब्राउज़र के लोकल स्टोरेज में सेव होती है। अंग्रेज़ी और हिन्दी बदलने से पेज का पाठ और लिंक का पता (?lang=hi) बदलता है।",
    privacy_s5_title: "जानकारी हटवाने का अनुरोध कैसे करें",
    privacy_s5_body:
      "यदि आप चाहते हैं कि हम वेटलिस्ट फ़ॉर्म में दी गई आपकी जानकारी हटा दें, तो कृपया {CONTACT_EMAIL} पर ईमेल करें और वह नाम व फ़ोन नंबर लिखें जो आपने फ़ॉर्म में दिया था।",
    privacy_contact_heading: "संपर्क",
    privacy_contact_body:
      "गोपनीयता से जुड़े सवाल या जानकारी हटवाने के अनुरोध के लिए {CONTACT_EMAIL} पर ईमेल करें।",
  },
};

let currentLang = "en";
const THEME_STORAGE_KEY = "taskdo-theme";
const VALID_THEMES = ["light", "dark"];

function getInitialTheme() {
  try {
    const theme = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (VALID_THEMES.includes(theme)) return theme;
  } catch (_err) {
    // Continue with the default theme when storage is unavailable.
  }
  return "light";
}

function applyTheme(theme, persist = false) {
  const selectedTheme = VALID_THEMES.includes(theme) ? theme : "light";
  document.documentElement.dataset.theme = selectedTheme;

  const isDark = selectedTheme === "dark";
  const toggleLabel = TRANSLATIONS[currentLang][isDark ? "theme_toggle_light" : "theme_toggle_dark"];
  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    button.setAttribute("aria-label", toggleLabel);
    button.setAttribute("aria-pressed", isDark ? "true" : "false");
    button.setAttribute("title", toggleLabel);
  });

  if (persist) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, selectedTheme);
    } catch (_err) {
      // The selected theme still applies for this page when storage is unavailable.
    }
  }
}

function isConfiguredUrl(value) {
  return typeof value === "string" && /^https?:\/\//i.test(value.trim());
}

function isConfiguredEmail(value) {
  return (
    typeof value === "string" &&
    value.trim() !== "" &&
    value.trim() !== "CONTACT_EMAIL" &&
    value.includes("@")
  );
}

function isConfiguredPhone(value) {
  if (typeof value !== "string") return false;
  const digits = value.replace(/\D/g, "");
  return digits.length >= 8;
}

function formatText(template) {
  const emailDisplay = SITE_CONFIG.CONTACT_EMAIL || "CONTACT_EMAIL";
  const brandDisplay = SITE_CONFIG.BRAND_NAME || "TASKDO";
  return template
    .replaceAll("{BRAND_NAME}", brandDisplay)
    .replaceAll("{CONTACT_EMAIL}", emailDisplay);
}

function getInitialLanguage() {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    if (paramLang === "hi" || paramLang === "en") return paramLang;
  } catch (_err) {
    // Default to English
  }
  return "en";
}

function showConfigNotice(messageKey) {
  const notice = document.getElementById("config-notice");
  if (!notice) return;
  const dict = TRANSLATIONS[currentLang];
  notice.textContent = dict[messageKey] || "";
  notice.hidden = false;
  notice.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function hideConfigNotice() {
  const notice = document.getElementById("config-notice");
  if (!notice) return;
  notice.textContent = "";
  notice.hidden = true;
}

function wireWaitlistButtons(selector, urlValue, noticeKey) {
  const configured = isConfiguredUrl(urlValue);
  document.querySelectorAll(selector).forEach((btn) => {
    if (configured) {
      btn.setAttribute("href", urlValue.trim());
      btn.setAttribute("target", "_blank");
      btn.setAttribute("rel", "noopener noreferrer");
      btn.dataset.placeholder = "false";
    } else {
      btn.setAttribute("href", "#waitlist");
      btn.removeAttribute("target");
      btn.removeAttribute("rel");
      btn.dataset.placeholder = "true";
    }
    btn.dataset.noticeKey = noticeKey;
  });
}

function applyConfigLinks() {
  const dict = TRANSLATIONS[currentLang];

  document.querySelectorAll("[data-config='brand']").forEach((el) => {
    el.textContent = SITE_CONFIG.BRAND_NAME || "TASKDO";
  });

  wireWaitlistButtons("[data-waitlist='family']", SITE_CONFIG.FAMILY_FORM_URL, "config_notice_family");
  wireWaitlistButtons("[data-waitlist='student']", SITE_CONFIG.STUDENT_FORM_URL, "config_notice_student");

  const whatsappLink = document.getElementById("link-whatsapp");
  if (whatsappLink) {
    if (isConfiguredPhone(SITE_CONFIG.WHATSAPP_NUMBER)) {
      const digits = SITE_CONFIG.WHATSAPP_NUMBER.replace(/\D/g, "");
      whatsappLink.setAttribute("href", `https://wa.me/${digits}`);
      whatsappLink.setAttribute("target", "_blank");
      whatsappLink.setAttribute("rel", "noopener noreferrer");
      whatsappLink.textContent = `${dict.footer_whatsapp_label} (${SITE_CONFIG.WHATSAPP_NUMBER.trim()})`;
    } else {
      whatsappLink.setAttribute("href", "#contact");
      whatsappLink.removeAttribute("target");
      whatsappLink.removeAttribute("rel");
      whatsappLink.textContent = dict.footer_whatsapp_placeholder;
    }
  }

  document.querySelectorAll("[data-config-whatsapp]").forEach((link) => {
    if (isConfiguredPhone(SITE_CONFIG.WHATSAPP_NUMBER)) {
      const digits = SITE_CONFIG.WHATSAPP_NUMBER.replace(/\D/g, "");
      link.setAttribute("href", `https://wa.me/${digits}`);
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    } else {
      link.setAttribute("href", "#contact");
      link.removeAttribute("target");
      link.removeAttribute("rel");
    }
    if (link.hasAttribute("data-config-icon")) {
      link.setAttribute("aria-label", dict.footer_whatsapp_label);
      link.setAttribute("title", dict.footer_whatsapp_label);
    }
  });

  document.querySelectorAll("[data-config-link='email']").forEach((link) => {
    if (isConfiguredEmail(SITE_CONFIG.CONTACT_EMAIL)) {
      const email = SITE_CONFIG.CONTACT_EMAIL.trim();
      link.setAttribute("href", `mailto:${email}`);
      link.removeAttribute("target");
      link.removeAttribute("rel");
      if (!link.hasAttribute("data-config-icon")) link.textContent = email;
    } else {
      link.setAttribute("href", "#contact");
      link.removeAttribute("target");
      link.removeAttribute("rel");
      if (!link.hasAttribute("data-config-icon")) {
        link.textContent = `${dict.footer_email_label} (CONTACT_EMAIL)`;
      }
    }
    if (link.hasAttribute("data-config-icon")) {
      link.setAttribute("aria-label", dict.footer_email_label);
      link.setAttribute("title", dict.footer_email_label);
    }
  });
}

function updateCrossPageLinks(lang) {
  const suffix = lang === "hi" ? "?lang=hi" : "";
  document.querySelectorAll("[data-page-link]").forEach((link) => {
    const target = link.getAttribute("data-page-link");
    const hash = link.getAttribute("data-page-hash") || "";
    if (target) link.setAttribute("href", `${target}${suffix}${hash}`);
  });
}

function applyLanguage(lang) {
  currentLang = lang === "hi" ? "hi" : "en";
  const dict = TRANSLATIONS[currentLang];
  const page = document.body.dataset.page || "home";

  document.documentElement.lang = currentLang;

  const metaMap = {
    privacy: ["privacy_meta_title", "privacy_meta_description"],
    students: ["students_meta_title", "students_meta_description"],
    work: ["work_meta_title", "work_meta_description"],
    about: ["about_meta_title", "about_meta_description"],
    services: ["services_meta_title", "services_meta_description"],
    how: ["how_meta_title", "how_meta_description"],
    join: ["join_meta_title", "join_meta_description"],
    faq: ["faq_meta_title", "faq_meta_description"],
  };
  const [titleKey, descKey] = metaMap[page] || ["meta_title", "meta_description"];
  document.title = formatText(dict[titleKey]);

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", formatText(dict[descKey]));

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", formatText(dict[titleKey]));

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute("content", formatText(dict[descKey]));

  const ogLocale = document.querySelector('meta[property="og:locale"]');
  if (ogLocale) ogLocale.setAttribute("content", currentLang === "hi" ? "hi_IN" : "en_IN");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && dict[key] !== undefined) el.textContent = formatText(dict[key]);
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (key && dict[key] !== undefined) el.setAttribute("aria-label", formatText(dict[key]));
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.getAttribute("data-i18n-alt");
    if (key && dict[key] !== undefined) el.setAttribute("alt", formatText(dict[key]));
  });

  const selectedTheme = document.documentElement.dataset.theme || "light";
  const isDark = selectedTheme === "dark";
  const toggleLabel = dict[isDark ? "theme_toggle_light" : "theme_toggle_dark"];
  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    button.setAttribute("aria-label", toggleLabel);
    button.setAttribute("aria-pressed", isDark ? "true" : "false");
    button.setAttribute("title", toggleLabel);
  });

  document.querySelectorAll(".lang-btn[data-lang]").forEach((btn) => {
    btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === currentLang ? "true" : "false");
  });

  const navToggle = document.querySelector("[data-nav-toggle]");
  if (navToggle) {
    const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
    const label = dict[isExpanded ? "nav_toggle_close_aria" : "nav_toggle_open_aria"];
    navToggle.setAttribute("aria-label", label);
    navToggle.setAttribute("title", label);
  }

  applyConfigLinks();
  updateCrossPageLinks(currentLang);
  if (typeof window.__refreshTaskdoInteractive === "function") {
    window.__refreshTaskdoInteractive();
  }
  hideConfigNotice();
}

function updateUrlLanguageParam(lang) {
  try {
    const url = new URL(window.location.href);
    if (lang === "hi") {
      url.searchParams.set("lang", "hi");
    } else {
      url.searchParams.delete("lang");
    }
    window.history.replaceState({}, "", url.toString());
  } catch (_err) {
    // Ignore on restricted origins
  }
}

function initScrollEffects() {
  const progressBar = document.getElementById("scroll-progress");
  const timelineWrap = document.getElementById("timeline-wrap");
  const timelineFill = document.getElementById("timeline-rail-fill");

  function onScroll() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      progressBar.style.width = `${pct.toFixed(2)}%`;
    }

    if (timelineWrap && timelineFill) {
      const rect = timelineWrap.getBoundingClientRect();
      const triggerPoint = window.innerHeight * 0.65;
      const raw = (triggerPoint - rect.top) / rect.height;
      const pct = Math.min(100, Math.max(0, raw * 100));
      timelineFill.style.height = `${pct.toFixed(1)}%`;
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();
}

function initRevealAnimations() {
  const targets = document.querySelectorAll("[data-reveal]");
  if (!targets.length) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  document.documentElement.classList.add("js-ready");

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

function initPortalTabs() {
  const tabs = [...document.querySelectorAll(".portal-tab[role='tab']")];
  if (!tabs.length) return;

  function activate(tab) {
    const targetId = tab.getAttribute("aria-controls");
    tabs.forEach((t) => {
      const selected = t === tab;
      t.setAttribute("aria-selected", selected ? "true" : "false");
      t.tabIndex = selected ? 0 : -1;
      const panelId = t.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      if (panel) panel.hidden = !selected;
    });
    const activePanel = targetId ? document.getElementById(targetId) : null;
    if (activePanel) {
      // Restart panel fade smoothly when toggled
      activePanel.style.animation = "none";
      void activePanel.offsetWidth;
      activePanel.style.animation = "";
    }
  }

  // Deep links such as join.html#student open the matching tab.
  if (window.location.hash === "#student") {
    const studentTab = tabs.find((t) => t.id === "tab-student");
    if (studentTab) activate(studentTab);
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activate(tab));
    tab.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        const dir = event.key === "ArrowRight" ? 1 : -1;
        const next = tabs[(index + dir + tabs.length) % tabs.length];
        activate(next);
        next.focus();
      }
    });
  });
}

/**
 * Join forms: no backend. Submitting opens WhatsApp with the answers filled in,
 * and the person presses send there. Nothing is stored on the site.
 */
const JOIN_FIELD_LABELS = {
  name: "Name",
  phone: "WhatsApp",
  area: "City / area",
  who: "Who needs help",
  notes: "Notes",
  email: "Email",
  college: "College",
  city: "City",
  availability: "Availability",
};
const JOIN_MULTI_LABELS = { help: "Help needed", interests: "Interests" };

function initJoinForms() {
  const forms = [...document.querySelectorAll("[data-join-form]")];
  if (!forms.length) return;
  const whatsappDigits = (SITE_CONFIG.WHATSAPP_NUMBER || "").replace(/\D/g, "");

  forms.forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = form.querySelector(".form-status");
      const setStatus = (text) => { if (status) status.textContent = text; };

      if (!form.reportValidity()) {
        setStatus("Please fill in the required fields.");
        return;
      }
      if (!whatsappDigits) {
        setStatus("WhatsApp number is not set up yet. Please email us instead.");
        return;
      }

      const kind = form.dataset.joinForm === "student" ? "Student helper (18+) waitlist" : "Find help waitlist";
      const data = new FormData(form);
      const lines = [`TASKDO — ${kind}`, ""];
      Object.entries(JOIN_FIELD_LABELS).forEach(([name, label]) => {
        const value = (data.get(name) || "").toString().trim();
        if (value) lines.push(`${label}: ${value}`);
      });
      Object.entries(JOIN_MULTI_LABELS).forEach(([name, label]) => {
        const values = data.getAll(name);
        if (values.length) lines.push(`${label}: ${values.join(", ")}`);
      });
      if (data.get("age18")) lines.push("Confirmed 18+ college student: yes");

      const url = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(lines.join("\n"))}`;
      window.open(url, "_blank", "noopener,noreferrer");
      setStatus("WhatsApp opened with your answers. Press send there to finish.");
    });
  });
}

function initMobileNavigation() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.getElementById("site-navigation");
  if (!toggle || !nav) return;

  function setExpanded(expanded) {
    toggle.setAttribute("aria-expanded", expanded ? "true" : "false");
    nav.classList.toggle("is-open", expanded);
    const dict = TRANSLATIONS[currentLang];
    const label = dict[expanded ? "nav_toggle_close_aria" : "nav_toggle_open_aria"];
    toggle.setAttribute("aria-label", label);
    toggle.setAttribute("title", label);
  }

  toggle.addEventListener("click", () => {
    setExpanded(toggle.getAttribute("aria-expanded") !== "true");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setExpanded(false));
  });
}

const STUDENT_VIBES = {
  tech: {
    img: "images/activity-tech-help-phone-app-video-calls.webp",
    en: {
      tag: "Tech & phones",
      title: "Turn tricky apps into calm confidence",
      desc: "Help someone set up a video call with family, sort photo albums, adjust text size, or understand everyday smartphone basics — patiently and side by side.",
      points: [
        "Setting up calls, messages & contact lists",
        "Organising photos and everyday settings",
        "Zero passwords, PINs or OTPs ever handled",
      ],
      alt: "A college student showing a man how to use his smartphone at home.",
    },
    hi: {
      tag: "टेक और फ़ोन",
      title: "मुश्किल ऐप्स को आसान बनाएँ",
      desc: "किसी को परिवार के साथ वीडियो कॉल करने, फ़ोटो सँभालने, अक्षरों का आकार बदलने या स्मार्टफोन की सामान्य चीज़ें धैर्य से सिखाएँ।",
      points: [
        "कॉल, मैसेज और कॉन्टैक्ट्स सेट करने में मदद",
        "फ़ोटो और सामान्य फ़ोन सेटिंग समझना",
        "कभी कोई पासवर्ड, PIN या OTP नहीं",
      ],
      alt: "एक कॉलेज छात्र घर पर किसी व्यक्ति को स्मार्टफोन चलाना सिखा रहा है।",
    },
  },
  errands: {
    img: "images/activity-shopping-market-grocery-errands.webp",
    en: {
      tag: "Shopping & errands",
      title: "Make neighbourhood trips lighter and brighter",
      desc: "Walk along to the local vegetable market, grocery shop, or stationery store — lending an extra pair of hands and friendly company along the way.",
      points: [
        "Walking together to nearby markets",
        "Helping carry light everyday bags",
        "Turning routine errands into social time",
      ],
      alt: "A college student and a woman choosing fresh vegetables together at a neighbourhood market.",
    },
    hi: {
      tag: "खरीदारी और छोटे काम",
      title: "बाज़ार के कामों को हल्का और सुखद बनाएँ",
      desc: "पास के सब्ज़ी बाज़ार, किराना या स्टेशनरी दुकान तक साथ चलें — एक मददगार हाथ और अच्छे साथ के साथ।",
      points: [
        "नज़दीकी बाज़ार तक साथ जाना",
        "हल्के रोज़मर्रा के थैले उठाने में मदद",
        "सामान्य कामों को मिलनसार समय बनाना",
      ],
      alt: "एक कॉलेज छात्र और महिला पास के बाज़ार में ताज़ी सब्ज़ियाँ चुन रहे हैं।",
    },
  },
  walks: {
    img: "images/activity-companionship-morning-walks-chats.webp",
    en: {
      tag: "Walks & chats",
      title: "Unhurried morning strolls and great stories",
      desc: "Sometimes the best help is simply showing up for a relaxed walk in the park and listening to stories from another generation.",
      points: [
        "Calm morning or evening park walks",
        "Genuine conversations without rushing",
        "Fresh air and friendly company",
      ],
      alt: "A college student walking and chatting with a woman along a sunlit park path.",
    },
    hi: {
      tag: "सैर और बातचीत",
      title: "सुबह की शांत सैर और प्यारी बातें",
      desc: "कई बार सबसे अच्छी मदद बस पार्क में आराम से टहलना और दूसरी पीढ़ी की कहानियाँ सुनना होती है।",
      points: [
        "पार्क में सुबह या शाम की शांत सैर",
        "बिना जल्दबाज़ी के दिल से बातचीत",
        "ताज़ी हवा और दोस्ताना साथ",
      ],
      alt: "एक कॉलेज छात्रा धूप से भरे पार्क के रास्ते पर महिला के साथ टहल और बात कर रही है।",
    },
  },
  chess: {
    img: "images/activity-hobbies-tea-chess.webp",
    en: {
      tag: "Chess & hobbies",
      title: "Chai, strategy, music and shared curiosity",
      desc: "Challenge a seasoned chess player over masala chai, listen to classic songs together, or trade favourite board game moves.",
      points: [
        "Chess, carrom, cards & board games",
        "Music, arts & creative afternoons",
        "Two generations learning from each other",
      ],
      alt: "A man and a college student laughing together over a wooden chess board with two cups of chai.",
    },
    hi: {
      tag: "शतरंज और शौक",
      title: "चाय, खेल, संगीत और साझा रुचियाँ",
      desc: "मसाला चाय के साथ शतरंज खेलें, पुराने गीत सुनें, या पसंदीदा बोर्ड गेम के साथ मज़ेदार दोपहर बिताएँ।",
      points: [
        "शतरंज, कैरम और बोर्ड गेम",
        "संगीत, कला और रचनात्मक समय",
        "दो पीढ़ियों का एक-दूसरे से सीखना",
      ],
      alt: "एक व्यक्ति और कॉलेज छात्र चाय के दो कप के साथ शतरंज खेलते हुए हँस रहे हैं।",
    },
  },
  learning: {
    img: "images/activity-reading-books-shared-stories.webp",
    en: {
      tag: "Reading & learning",
      title: "Share stories, languages and study spark",
      desc: "Read a newspaper or novel aloud, practise conversational English, or help a child with a school project while a parent is nearby.",
      points: [
        "Reading books, poems or newspapers aloud",
        "Simple study & curiosity sessions",
        "Calm encouragement at their pace",
      ],
      alt: "A college student reading a book together with a family member at home.",
    },
    hi: {
      tag: "पढ़ना और सीखना",
      title: "कहानियाँ, भाषा और सीखने की उमंग साझा करें",
      desc: "किताब या अख़बार पढ़कर सुनाएँ, बोलचाल का अभ्यास करें, या अभिभावक की मौजूदगी में बच्चे को सीखने में मदद करें।",
      points: [
        "किताबें, कविताएँ या अख़बार पढ़ना",
        "सरल पढ़ाई और जिज्ञासा भरे सत्र",
        "उनकी गति के साथ शांत मार्गदर्शन",
      ],
      alt: "एक कॉलेज छात्र घर पर परिवार के सदस्य के साथ किताब पढ़ रहा है।",
    },
  },
  home: {
    img: "images/activity-gardening-plants-garden-time.webp",
    en: {
      tag: "Kitchen & garden",
      title: "Balcony gardens and simple kitchen moments",
      desc: "Help pot balcony plants, water herbs in the morning sun, or prep veggies together while swapping family recipes.",
      points: [
        "Light watering & balcony plant care",
        "Simple meal prep side by side",
        "Peaceful hands-on hobbies at home",
      ],
      alt: "A college student tending balcony plants alongside a smiling family member.",
    },
    hi: {
      tag: "रसोई और बाग़बानी",
      title: "बालकनी के पौधे और रसोई के सरल पल",
      desc: "बालकनी के पौधों को पानी देने, गमलों की देखभाल करने या साथ में सब्ज़ी काटकर हल्का खाना बनाने में हाथ बँटाएँ।",
      points: [
        "बालकनी के पौधों की हल्की देखभाल",
        "साथ में आसान खाना बनाने की तैयारी",
        "घर पर शांत और रचनात्मक शौक",
      ],
      alt: "एक कॉलेज छात्र परिवार के सदस्य के साथ बालकनी के पौधों की देखभाल कर रहा है।",
    },
  },
};

function initStudentVibes() {
  const chips = [...document.querySelectorAll("[data-vibe]")];
  const imgEl = document.getElementById("vibe-img");
  const tagEl = document.getElementById("vibe-tag");
  const titleEl = document.getElementById("vibe-title");
  const descEl = document.getElementById("vibe-desc");
  const listEl = document.getElementById("vibe-points");
  if (!chips.length || !imgEl || !titleEl) return;

  let activeKey = "tech";

  function render() {
    const entry = STUDENT_VIBES[activeKey] || STUDENT_VIBES.tech;
    const copy = entry[currentLang] || entry.en;
    imgEl.src = entry.img;
    imgEl.alt = copy.alt;
    if (tagEl) tagEl.textContent = copy.tag;
    titleEl.textContent = copy.title;
    if (descEl) descEl.textContent = copy.desc;
    if (listEl) {
      listEl.innerHTML = "";
      copy.points.forEach((point) => {
        const li = document.createElement("li");
        const dot = document.createElement("span");
        dot.className = "vibe-bullet-dot";
        dot.setAttribute("aria-hidden", "true");
        const span = document.createElement("span");
        span.textContent = point;
        li.appendChild(dot);
        li.appendChild(span);
        listEl.appendChild(li);
      });
    }
    chips.forEach((chip) => {
      chip.setAttribute("aria-pressed", chip.dataset.vibe === activeKey ? "true" : "false");
    });
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeKey = chip.dataset.vibe || "tech";
      render();
    });
  });

  render();
  return render;
}

function initCollabBuilder() {
  const roleBtns = [...document.querySelectorAll("[data-collab-role]")];
  const goalBtns = [...document.querySelectorAll("[data-collab-goal]")];
  const box = document.getElementById("collab-message-box");
  const waBtn = document.getElementById("collab-send-wa");
  const gmBtn = document.getElementById("collab-send-gmail");
  const copyBtn = document.getElementById("collab-copy-btn");
  const feedback = document.getElementById("collab-copy-feedback");
  if (!roleBtns.length || !box) return;

  let activeRole = "college";
  let activeGoal = "pilot";

  function buildMessage() {
    const dict = TRANSLATIONS[currentLang];
    const roleLabel = dict[`ww_role_${activeRole}`] || activeRole;
    const goalLabel = dict[`ww_goal_${activeGoal}`] || activeGoal;
    const brand = SITE_CONFIG.BRAND_NAME || "TASKDO";

    if (currentLang === "hi") {
      return `नमस्ते ${brand} टीम,\n\nमैं एक "${roleLabel}" से संपर्क कर रहा/रही हूँ। मेरी रुचि "${goalLabel}" में है।\n\nक्या हम इस बारे में एक छोटी बातचीत कर सकते हैं कि हम शुरुआत में साथ कैसे काम कर सकते हैं?\n\nधन्यवाद!`;
    }
    return `Hi ${brand} team,\n\nI'm reaching out from a ${roleLabel}, and I'd love to explore how we can "${goalLabel}" together.\n\nWould you be open to a quick chat about partnering as you get ready to launch?\n\nLooking forward to connecting!`;
  }

  function render() {
    const message = buildMessage();
    box.textContent = message;
    roleBtns.forEach((b) =>
      b.setAttribute("aria-pressed", b.dataset.collabRole === activeRole ? "true" : "false")
    );
    goalBtns.forEach((b) =>
      b.setAttribute("aria-pressed", b.dataset.collabGoal === activeGoal ? "true" : "false")
    );

    const digits = (SITE_CONFIG.WHATSAPP_NUMBER || "").replace(/\D/g, "");
    if (waBtn && digits.length >= 8) {
      waBtn.href = `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
    }
    const email = (SITE_CONFIG.CONTACT_EMAIL || "").trim();
    if (gmBtn && email.includes("@")) {
      const subject =
        currentLang === "hi"
          ? `${SITE_CONFIG.BRAND_NAME || "TASKDO"} साझेदारी बातचीत`
          : `Collaborating with ${SITE_CONFIG.BRAND_NAME || "TASKDO"}`;
      gmBtn.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    }
    if (feedback) feedback.textContent = "";
  }

  roleBtns.forEach((b) =>
    b.addEventListener("click", () => {
      activeRole = b.dataset.collabRole || "college";
      render();
    })
  );
  goalBtns.forEach((b) =>
    b.addEventListener("click", () => {
      activeGoal = b.dataset.collabGoal || "pilot";
      render();
    })
  );

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const dict = TRANSLATIONS[currentLang];
      const msg = buildMessage();
      try {
        await navigator.clipboard.writeText(msg);
        if (feedback) feedback.textContent = dict.ww_copied;
      } catch (_err) {
        if (feedback) feedback.textContent = dict.ww_copy_fail;
      }
    });
  }

  render();
  return render;
}

function initStudentCalculator() {
  const hoursInput = document.getElementById("calc-hours");
  const hoursLabel = document.getElementById("calc-hours-label");
  const distInput = document.getElementById("calc-distance");
  const distLabel = document.getElementById("calc-distance-label");
  const distBox = document.getElementById("calc-distance-box");
  const visitsInput = document.getElementById("calc-visits");
  const visitsLabel = document.getElementById("calc-visits-label");
  const presetBtns = [...document.querySelectorAll(".calc-preset[data-hours]")];
  const workBtns = [...document.querySelectorAll("[data-calc-work]")];
  const vehicleBtns = [...document.querySelectorAll("[data-calc-vehicle]")];
  const totalEl = document.getElementById("calc-total");
  const rowWorkIcon = document.getElementById("calc-row-work-icon");
  const rowWorkText = document.getElementById("calc-row-work-text");
  const rowWorkVal = document.getElementById("calc-row-work-val");
  const rowVehicleIcon = document.getElementById("calc-row-vehicle-icon");
  const rowVehicleText = document.getElementById("calc-row-vehicle-text");
  const rowVehicleVal = document.getElementById("calc-row-vehicle-val");
  const monthlyLabel = document.getElementById("calc-monthly-label");
  const monthlyVal = document.getElementById("calc-monthly-val");

  if (!hoursInput || !workBtns.length || !vehicleBtns.length || !totalEl) return;

  let activeWork = "errands";
  let activeVehicle = "scooter";
  let lastTotal = -1;

  function renderINR(target, num) {
    if (!target) return;
    target.innerHTML = "";
    const sym = document.createElement("span");
    sym.className = "inr-symbol";
    sym.textContent = "₹";
    const amt = document.createElement("span");
    amt.className = "inr-amount";
    amt.textContent = Math.round(num).toLocaleString("en-IN");
    target.appendChild(sym);
    target.appendChild(amt);
  }

  function cloneSvg(sourceBtn, target) {
    if (!sourceBtn || !target) return;
    const svg = sourceBtn.querySelector("svg");
    if (!svg) return;
    target.innerHTML = "";
    target.appendChild(svg.cloneNode(true));
  }

  function renderRateLabels() {
    const dict = TRANSLATIONS[currentLang];
    document.querySelectorAll("[data-calc-rate]").forEach((el) => {
      const k = el.getAttribute("data-calc-rate");
      const rate = STUDENT_CALC_CONFIG.workRates[k] || 0;
      el.textContent = `₹${rate}/${dict.calc_hr_singular}*`;
    });
    document.querySelectorAll("[data-calc-vrate]").forEach((el) => {
      const k = el.getAttribute("data-calc-vrate");
      const v = STUDENT_CALC_CONFIG.vehicles[k];
      if (!v) return;
      if (v.perKm > 0) {
        el.textContent = `₹${v.base} + ₹${v.perKm}/km*`;
      } else if (v.base > 0) {
        el.textContent = `₹${v.base} ${dict.calc_flat_suffix}`;
      } else {
        el.textContent = "₹0";
      }
    });
  }

  function render() {
    const dict = TRANSLATIONS[currentLang];
    const hours = Number(hoursInput.value) || 2;
    const dist = distInput ? Number(distInput.value) || 6 : 6;
    const visits = visitsInput ? Number(visitsInput.value) || 8 : 8;

    const workRate = STUDENT_CALC_CONFIG.workRates[activeWork] || 120;
    const vConf = STUDENT_CALC_CONFIG.vehicles[activeVehicle] || STUDENT_CALC_CONFIG.vehicles.walk;

    const workTotal = hours * workRate;
    const travelTotal = vConf.needsDistance ? vConf.base + dist * vConf.perKm : vConf.base;
    const perVisit = workTotal + travelTotal;
    const monthly = perVisit * visits;

    const hrUnit = hours === 1 ? dict.calc_hr_singular : dict.calc_hr_plural;
    const visitUnit = visits === 1 ? dict.calc_visit_singular : dict.calc_visit_plural;

    if (hoursLabel) hoursLabel.textContent = `${hours} ${hrUnit}`;
    if (distLabel) distLabel.textContent = `${dist} km`;
    if (visitsLabel) visitsLabel.textContent = `${visits} ${visitUnit}`;
    if (distBox) distBox.hidden = !vConf.needsDistance;

    presetBtns.forEach((btn) => {
      btn.setAttribute("aria-pressed", Number(btn.dataset.hours) === hours ? "true" : "false");
    });

    const activeWorkBtn = workBtns.find((b) => b.dataset.calcWork === activeWork);
    const activeVehicleBtn = vehicleBtns.find((b) => b.dataset.calcVehicle === activeVehicle);
    workBtns.forEach((b) =>
      b.setAttribute("aria-pressed", b.dataset.calcWork === activeWork ? "true" : "false")
    );
    vehicleBtns.forEach((b) =>
      b.setAttribute("aria-pressed", b.dataset.calcVehicle === activeVehicle ? "true" : "false")
    );

    const workLabel = dict[`calc_w_${activeWork}`] || activeWork;
    const vehicleLabel = dict[`calc_v_${activeVehicle}`] || activeVehicle;

    cloneSvg(activeWorkBtn, rowWorkIcon);
    cloneSvg(activeVehicleBtn, rowVehicleIcon);

    if (rowWorkText) rowWorkText.textContent = `${workLabel} · ${hours} ${hrUnit}`;
    renderINR(rowWorkVal, workTotal);

    if (rowVehicleText) {
      rowVehicleText.textContent = vConf.needsDistance
        ? `${vehicleLabel} · ${dist} km`
        : vehicleLabel;
    }
    renderINR(rowVehicleVal, travelTotal);

    renderINR(totalEl, perVisit);
    if (lastTotal !== -1 && lastTotal !== perVisit) {
      totalEl.classList.remove("is-bumped");
      void totalEl.offsetWidth;
      totalEl.classList.add("is-bumped");
      setTimeout(() => totalEl.classList.remove("is-bumped"), 220);
    }
    lastTotal = perVisit;

    if (monthlyLabel) monthlyLabel.textContent = `${dict.calc_monthly_prefix} (${visits} ${visitUnit})`;
    renderINR(monthlyVal, monthly);

    renderRateLabels();
  }

  hoursInput.addEventListener("input", render);
  if (distInput) distInput.addEventListener("input", render);
  if (visitsInput) visitsInput.addEventListener("input", render);

  presetBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      hoursInput.value = btn.dataset.hours || "2";
      render();
    })
  );

  workBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      activeWork = btn.dataset.calcWork || "errands";
      render();
    })
  );

  vehicleBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      activeVehicle = btn.dataset.calcVehicle || "walk";
      render();
    })
  );

  render();
  return render;
}

function initFounderTilt() {
  const card = document.getElementById("founder-card");
  if (!card) return;
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (prefersReduced || !canHover) return;

  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(1200px) rotateY(${(x * 4).toFixed(2)}deg) rotateX(${(-y * 3).toFixed(2)}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
}

const WISHLIST_PARTNERS = {
  row1: [
    { name: "IIT Bombay", abbr: "IITB", logo: "icons/iit-bombay.webp", type: "univ", tone: "" },
    { name: "IIT Delhi", abbr: "IITD", logo: "icons/iit-delhi.webp", type: "univ", tone: "orange" },
    { name: "IIT Kanpur", abbr: "IITK", logo: "icons/iit-kanpur.webp", type: "univ", tone: "teal" },
    { name: "IIT Hyderabad", abbr: "IITH", logo: "icons/iit-hyderabad.webp", type: "univ", tone: "orange" },
    { name: "IIT Jodhpur", abbr: "IITJ", logo: "icons/iit-jodhpur.webp", type: "univ", tone: "purple" },
    { name: "IIT Madras", abbr: "IITM", logo: "icons/iit-madras.webp", type: "univ", tone: "green" },
    { name: "IIT Kharagpur", abbr: "KGP", logo: "icons/iit-kharagpur.webp", type: "univ", tone: "purple" },
    { name: "IIT Roorkee", abbr: "IITR", logo: "icons/iit-roorkee.webp", type: "univ", tone: "" },
    { name: "IISc Bengaluru", abbr: "IISc", logo: "icons/iisc-bengaluru.webp", type: "univ", tone: "orange" },
    { name: "Delhi University", abbr: "DU", logo: "icons/delhi-university.webp", type: "univ", tone: "green" },
    { name: "JNU New Delhi", abbr: "JNU", logo: "icons/jnu-delhi.webp", type: "univ", tone: "teal" },
    { name: "BHU Varanasi", abbr: "BHU", logo: "icons/bhu-varanasi.webp", type: "univ", tone: "orange" },
    { name: "BITS Pilani", abbr: "BITS", logo: "icons/bits-pilani.webp", type: "univ", tone: "purple" },
    { name: "IIM Ahmedabad", abbr: "IIMA", logo: "icons/iim-ahmedabad.webp", type: "univ", tone: "" },
    { name: "IIM Bangalore", abbr: "IIMB", logo: "icons/iim-bangalore.webp", type: "univ", tone: "green" },
  ],
  row2: [
    { name: "Anna University", abbr: "AU", logo: "icons/anna-university.webp", type: "univ", tone: "teal" },
    { name: "Jadavpur University", abbr: "JU", logo: "icons/jadavpur-university.webp", type: "univ", tone: "purple" },
    { name: "NIT Trichy", abbr: "NITT", logo: "icons/nit-trichy.webp", type: "univ", tone: "" },
    { name: "NIT Surathkal", abbr: "NITK", logo: "icons/nit-surathkal.webp", type: "univ", tone: "teal" },
    { name: "Ashoka University", abbr: "ASH", logo: "icons/ashoka-university.webp", type: "univ", tone: "orange" },
    { name: "Christ University", abbr: "CU", logo: "icons/christ-university.webp", type: "univ", tone: "purple" },
    { name: "Symbiosis Pune", abbr: "SIU", logo: "icons/symbiosis-pune.webp", type: "univ", tone: "orange" },
    { name: "Manipal (MAHE)", abbr: "MAHE", logo: "icons/manipal-mahe.webp", type: "univ", tone: "green" },
    { name: "NSS India", abbr: "NSS", logo: "icons/nss-india.webp", type: "club", tone: "orange" },
    { name: "Rotaract Clubs", abbr: "ROT", logo: "icons/rotaract-clubs.webp", type: "club", tone: "purple" },
    { name: "Leo Clubs India", abbr: "LEO", logo: "icons/leo-clubs.webp", type: "club", tone: "green" },
    { name: "Enactus India", abbr: "ENA", logo: "icons/enactus-india.webp", type: "club", tone: "orange" },
    { name: "NCC India", abbr: "NCC", logo: "icons/ncc-india.webp", type: "club", tone: "" },
    { name: "HelpAge India", abbr: "HAI", logo: "icons/helpage-india.webp", type: "comm", tone: "green" },
    { name: "Robin Hood Army", abbr: "RHA", logo: "icons/robin-hood-army.webp", type: "comm", tone: "teal" },
  ],
};

function getPartnerIconSvg(type) {
  if (type === "club") {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`;
  }
  if (type === "comm") {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`;
  }
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`;
}

function initWishlistPartners() {
  const all = [...WISHLIST_PARTNERS.row1, ...WISHLIST_PARTNERS.row2];
  const tracks = [
    { el: document.getElementById("wishlist-track-1"), items: all.slice(0, 8) },
    { el: document.getElementById("wishlist-track-2"), items: all.slice(8, 16) },
    { el: document.getElementById("wishlist-track-3"), items: all.slice(16, 23) },
    { el: document.getElementById("wishlist-track-4"), items: all.slice(23, 30) },
  ].filter((t) => t.el);
  if (!tracks.length) return;

  function buildTrack(container, items) {
    const dict = TRANSLATIONS[currentLang];
    const suffix = currentLang === "hi" ? "?lang=hi" : "";
    container.innerHTML = "";

    [false, true].forEach((isClone) => {
      items.forEach((item) => {
        const a = document.createElement("a");
        a.className = "wish-pill";
        a.href = `work-with-us.html${suffix}#intro-builder`;
        if (isClone) {
          a.setAttribute("aria-hidden", "true");
          a.tabIndex = -1;
        }

        const emblem = document.createElement("span");
        emblem.className = `wish-emblem${item.tone ? ` wish-emblem--${item.tone}` : ""}`;
        if (item.logo) {
          const logoImg = document.createElement("img");
          logoImg.src = item.logo;
          logoImg.alt = "";
          logoImg.loading = "lazy";
          emblem.appendChild(logoImg);
        } else if (item.abbr) {
          emblem.textContent = item.abbr;
        } else {
          emblem.innerHTML = getPartnerIconSvg(item.type);
        }

        const text = document.createElement("span");
        text.className = "wish-text";

        const name = document.createElement("span");
        name.className = "wish-name";
        name.textContent = item.name;

        const kind = document.createElement("span");
        kind.className = "wish-kind";
        kind.textContent = dict[`wp_type_${item.type}`] || "";

        text.appendChild(name);
        text.appendChild(kind);
        a.appendChild(emblem);
        a.appendChild(text);
        container.appendChild(a);
      });
    });
  }

  function render() {
    tracks.forEach(({ el, items }) => buildTrack(el, items));
  }

  render();
  return render;
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(getInitialTheme());
  applyLanguage(getInitialLanguage());

  const refreshVibes = initStudentVibes();
  const refreshCalc = initStudentCalculator();
  const refreshCollab = initCollabBuilder();
  const refreshWishlist = initWishlistPartners();
  initFounderTilt();
  window.__refreshTaskdoInteractive = () => {
    if (refreshVibes) refreshVibes();
    if (refreshCalc) refreshCalc();
    if (refreshCollab) refreshCollab();
    if (refreshWishlist) refreshWishlist();
  };

  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const isDark = document.documentElement.dataset.theme === "dark";
      applyTheme(isDark ? "light" : "dark", true);
    });
  });

  document.querySelectorAll(".lang-btn[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-lang");
      if (selected && selected !== currentLang) {
        applyLanguage(selected);
        updateUrlLanguageParam(selected);
      }
    });
  });

  document.querySelectorAll("[data-waitlist]").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      if (btn.dataset.placeholder === "true") {
        event.preventDefault();
        showConfigNotice(btn.dataset.noticeKey || "config_notice_family");
      }
    });
  });

  window.addEventListener("popstate", () => {
    applyLanguage(getInitialLanguage());
  });

  initMobileNavigation();
  initPortalTabs();
  initJoinForms();
  initScrollEffects();
  initRevealAnimations();
});
