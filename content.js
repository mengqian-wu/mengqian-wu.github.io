/* ============================================================
   CONTENT FOR mengqian-wu.github.io
   Edit this file to change what the site says. You never need
   to touch index.html to add a project or a paper.
   - Text goes between quotes. Use ’ for apostrophes inside text.
   - Every item ends with a comma.
   ============================================================ */

/* Where "Leave a note" sends messages once the site is live.
   Make a free form at formspree.io, then paste its URL here,
   e.g. "https://formspree.io/f/abcdwxyz". Empty = preview mode. */
window.NOTE_ENDPOINT = "";

/* The five ingredients (disciplines). Keys are used by projects below. */
window.ING = {
  psych: {n: "Strawberry", d: "Psychology", c: "#e2474f",
    t: "Where it started. A B.S. in Cognitive Psychology at Illinois with Research Honors and the Outstanding Undergraduate Award (1st in Cognitive Psychology), and now a Ph.D. in Educational and Counselling Psychology at McGill."},
  stats: {n: "Blueberry", d: "Statistics", c: "#4c5fb8",
    t: "A minor in Statistics at Illinois that kept growing: structural equation modeling, psychometrics, meta-analysis, computational modeling, and epistemic and ordered network analysis."},
  econ: {n: "Chocolate", d: "Economics", c: "#6b3f2e",
    t: "A B.S. in Economics at Illinois. It shows up whenever I think about incentives, scarce resources and the people a product serves, from engagement metrics at X2O to a chatbot that rations prompts."},
  ls: {n: "Cream", d: "Learning sciences", c: "#d9b77a",
    t: "What holds everything together. An M.S.Ed. in Learning Sciences and Technologies at Penn and a Ph.D. at McGill and Mila, focused on self-regulated learning, AI literacy and intelligent tutoring."},
  cs: {n: "Honey", d: "Computer science", c: "#e7a43a",
    t: "An M.S. in Computer and Information Technology at Penn, so I can build what I study: Python, R, SQL, Java, React, PyTorch, Hugging Face, LangChain and RAG."}
};

/* PROJECTS. To add one, copy a block from { to }, paste it, and edit.
   id    short name with no spaces (used in links)
   dish  the dessert name shown on the card front
   art   which drawing to use: tart, roll, mousse, cheesecake, puff, parfait, muffin
   ing   two or three ingredient keys: psych, stats, econ, ls, cs
   img   optional screenshot inside the img folder, e.g. "img/flowyo.jpg"
   links list of [label, url] pairs, or [] for none                     */
window.PROJECTS = [
  {id: "mental-spa", dish: "Strawberry honey tart", art: "tart", ing: ["psych", "cs"],
    t: "Mental Spa", tag: "Penn MCIT Hackathon 2023 · 1st Place Overall, Most Creative, Best UI",
    img: "img/mental-spa.jpg",
    p: "A web app that checks in on your mental state with a short survey and a daily facial-expression reflection. When negative energy builds up it draws a tip card from a box, like cleaning your room or drinking a cup of tea, and finishing the task brings the score back down.",
    s: "JavaScript, Bootstrap, Spring Boot, Hibernate, MySQL",
    links: [["Code", "https://github.com/mengqian-wu/mental_spa"], ["Video", "https://youtu.be/ZyNAfTr4icc"]]},
  {id: "flowyo", dish: "Strawberry cream roll", art: "roll", ing: ["psych", "ls", "cs"],
    t: "Flowyo", tag: "AI literacy and virtual internship platform",
    p: "An AI literacy training platform I designed and built from concept to launch. Content is tailored to 900+ occupational roles, with adaptive feedback that scaffolds self-regulated learning. Its research mode runs the intervention study in my dissertation.",
    s: "TypeScript", links: []},
  {id: "chatbot", dish: "Chocolate mousse with honey", art: "mousse", ing: ["econ", "ls", "cs"],
    t: "Limited-Resource Chatbot", tag: "Research platform",
    p: "A familiar chat interface for studying how limits on AI access shape students’ thinking. One group asks freely, the other gets four prompts and watches the budget run down. Every prompt, revision and token is logged so reasoning can be traced over time.",
    s: "Node.js, Express, DeepSeek API",
    links: [["Code", "https://github.com/mengqian-wu/resource_limit_chatbot"]]},
  {id: "epistemic", dish: "Blueberry cheesecake", art: "cheesecake", ing: ["stats", "ls", "cs"],
    t: "Epistemic AI Literacy", tag: "ALIT4ALL workshop at AIED 2026",
    p: "A coding and detection approach for epistemic aims and processes in 1,000+ student and AI co-programming conversations, released with the dataset and processing scripts.",
    s: "Python, Jupyter",
    links: [["Code", "https://github.com/mengqian-wu/Epistemic_AI_Literacy_ALIT4ALL-AIED2026"], ["arXiv", "https://arxiv.org/abs/2607.00211"]]},
  {id: "think", dish: "Berry cream puff", art: "puff", ing: ["psych", "ls", "cs"],
    t: "THiNK", tag: "AIED 2026 · 15% acceptance",
    p: "A framework that asks whether large language models can think aloud and reflect on their work the way human learners do.",
    s: "Python, LLM evaluation",
    links: [["Paper", "https://doi.org/10.1007/978-3-032-29755-6_38"]]},
  {id: "srl", dish: "Berry parfait", art: "parfait", ing: ["psych", "stats", "ls"],
    t: "SRL and Epistemic Emotions", tag: "AERA 2027",
    p: "Processing and modeling 300+ think-aloud transcripts from elementary students solving math problems, using ordered network analysis to trace how learning strategies and emotions follow one another.",
    s: "Python, ENA/ONA",
    links: [["Code", "https://github.com/mengqian-wu/SRL-and-Epistemic-Emotion"]]},
  {id: "child-speech", dish: "Blueberry honey muffin", art: "muffin", ing: ["psych", "stats", "cs"],
    t: "Child-speech NLP pipeline", tag: "Language and Learning Lab, Illinois",
    p: "A reusable Python pipeline for the linguistic features of naturalistic adult and child speech, adopted for long-term lab use. Part of a published corpus of picture-book reading with 2 to 3 year olds.",
    s: "Python, NLP", links: []}
];

/* RESEARCH EXPERIENCE: h = place, r = role line, b = bullet points */
window.RESEARCH = [
  {h: "McGill University & Mila", r: "Doctoral researcher · Montreal · 2023 to now", b: [
    "Designed and built an AI literacy training platform from concept to launch, tailored to 900+ occupational roles",
    "Leading a best-evidence synthesis of which design features make AI literacy interventions effective",
    "Led THiNK, a framework testing whether LLMs can self-reflect like human learners (AIED 2026)",
    "Built a detection approach for epistemic aims in 1,000+ human and AI co-programming conversations",
    "Analyzed 300+ think-aloud transcripts with ENA/ONA, NLP and machine learning; findings informed an AI learning-support tool",
    "Co-developed rubrics and a ten-category annotation framework for human and GPT-4o debate arguments"]},
  {h: "LearnLab Summer School, Carnegie Mellon", r: "Researcher · Pittsburgh · Aug 2024, Aug 2025", b: [
    "Built an intelligent tutoring module on exponential growth with CTAT, then used LLMs to auto-generate math word problems",
    "Compared student and LLM code and found intro programming students wrote more varied solutions (SIGCSE 2026)"]},
  {h: "Tsinghua University", r: "Research assistant · Beijing · May to Aug 2023", b: [
    "Researched factors associated with adolescent mental health, including depression, anxiety, suicidal ideation and self-harm",
    "Led large-scale neuroimaging and electrophysiology experiments, collecting fMRI and EEG data from 20+ participants",
    "Administered standardized psychological assessments of depression, anxiety and other mental health indicators",
    "Conducted 50+ telephone interviews to collect behavioral and mental health data"]},
  {h: "Penn Center for Learning Analytics", r: "Research assistant · Philadelphia · 2021 to 2022", b: [
    "Built Python pipelines to extract learner behavior features from raw interaction logs",
    "Linked students’ math reflections in CueThink to learning outcomes with ENA and SEM (ICQE 2022, master’s thesis)"]},
  {h: "Language and Learning Lab, Illinois", r: "Research assistant · Champaign", b: [
    "Contributed to a published corpus of picture-book reading with young children",
    "Wrote an honors thesis on conversational turn-taking in free play and book reading"]}
];

window.INDUSTRY = [
  {h: "X2O Media", r: "Quantitative research intern · Montreal · 2024 to 2025", b: [
    "Scoping review of 300+ studies on video conferencing for education, proposing Ten Affordances for VC design (AERA 2026)",
    "Led theory-driven features for the OneRoom product: reflection check-ins, facial expression detectors and an AI learning assistant",
    "Defined key engagement metrics from customer usage data in Azure"]},
  {h: "Technical Consulting & Research", r: "Data analysis intern · Philadelphia · 2022 to 2023", b: [
    "Designed learner surveys and used feature engineering and machine learning to find what drives performance",
    "Co-authored an ASEE 2023 paper applying a CRM approach to improve learning tools"]},
  {h: "Penn Biotech Group, Wharton", r: "Consulting project team leader · Philadelphia", b: [
    "Identified 30 prospective clients for a clinical care orchestration platform",
    "Assessed gaps in virtual care and telemedicine to find customer needs",
    "Drafted outreach and customer discovery interviews"]},
  {h: "Chinese Engineering Student Association", r: "Department coordinator · Champaign", b: [
    "Organized career seminars and festival celebrations for 100+ attendees"]}
];

/* PUBLICATIONS: newest first. A plain line in quotes, or
   {t: "citation", doi: "10.xxxx/xxxx"} to add a DOI link,
   or {t: "citation", url: "https://..."} for any other link. */
window.PUBS = [
  "Wu, M., Yiran, L., & Lobczowski, N. G. (under review). What AI literacy is actually needed: An occupational role based analysis of jobs in O*NET.",
  "Wu, M., Zhang, S., & Lobczowski, N. G. (2027). What makes AI literacy interventions effective? A best-evidence synthesis. AERA 2027.",
  "Wu, M., Ramloll, L., & Lobczowski, N. G. (2027). Towards context-specific AI literacy: Teachers’ assessments of AI-generated math problems. AERA 2027.",
  "Wu, M., Muis, K. R., Li, S., & Kisil, C. (2027). Ordered networks of self-regulated learning strategies and epistemic emotions during elementary students’ math problem solving. AERA 2027.",
  {t: "Wu, M. (2026). Constructing epistemic AI literacy: Detecting epistemic aims and processes in student-AI co-programming. ALIT4ALL at AIED 2026. arXiv:2607.00211.", url: "https://arxiv.org/abs/2607.00211"},
  {t: "Wu, M.*, Yu, Y.*, Lin, Y., & Lobczowski, N. G. THiNK: Can large language models think-aloud? AIED 2026, LNCS 16582. 15% acceptance.", doi: "10.1007/978-3-032-29755-6_38"},
  {t: "Fang, L., Wu, M., Hou, X., Dorodchi, M., & Brusilovsky, P. (2026). Are CS1 students more creative than LLM in solving a problem? SIGCSE 2026.", doi: "10.1145/3770761.3777221"},
  {t: "Zhang, Y., Gao, J., Huang, X., Li, S., Wu, M., Lin, Y., & Lobczowski, N. G. (2026). The effectiveness of technology integration in secondary mathematics: A meta-analysis. Canadian Journal of Science, Mathematics, and Technology Education, 26, 72.", doi: "10.1007/s42330-026-00494-1"},
  "Lobczowski, N. G., Wu, M., et al. (2027). Tailoring training for technology integration to secondary mathematics teachers: A design-based research study. AERA 2027.",
  {t: "Stoops, A., Wu, M., Jung, I. H., & Montag, J. (2024). A novel corpus of naturalistic picture book reading with 2 to 3 year-old children. Language Development Research, 4(1).", doi: "10.34842/3kz6-4s17"},
  {t: "Wu, M., Zhang, J., & Barany, A. (2023). Understanding detectors for SMART model cognitive operation in mathematical problem-solving: An epistemic network analysis. ICQE 2022.", doi: "10.1007/978-3-031-31726-2_22"},
  {t: "Piliouras, T., Wu, M., Yu, R., Crasto, S., & Gupta, N. (2023). An evidence-based approach for deeper understanding of student, teacher, and learning dynamics. ASEE 2023.", doi: "10.18260/1-2--42615"}
];

window.HONORS = [
  "SSHRC Doctoral Fellowship, $40K/yr (2026)",
  "FRQSC Doctoral Scholarship, $25K/yr (2024)",
  "Mitacs Accelerate Fellowship, $30K (2024)",
  "McGill Graduate Excellence Fellowship, $63K (2023)",
  "Penn GSE Merit-based Scholarship, $10,000",
  "Outstanding Undergraduate Student Award, Cognitive Psychology 1st, Illinois",
  "Dean’s List (top 15%), Illinois; Honor Graduate, LeaderShape Institute"
];

/* EDUCATION: [school, degrees, details] */
window.EDU = [
  ["McGill University", "Ph.D., Learning Sciences, Educational and Counselling Psychology", "2023 to 2028 (expected) · GPA 3.83"],
  ["University of Pennsylvania", "M.S., Computer and Information Technology (2024 to 2028, expected) and M.S.Ed., Learning Sciences and Technologies (2021 to 2022)", "One combined transcript for both degrees · GPA 3.78"],
  ["University of Illinois Urbana-Champaign", "B.S., Cognitive Psychology & Economics, minor in Statistics", "Research Honors · 2018 to 2021 · GPA 3.75"]
];

window.SKILLS = [
  ["Methods", "SEM, computational modeling, meta-analysis, psychometrics, ENA/ONA, think-aloud and qualitative coding, experimental and survey design"],
  ["Code", "Python, R, SQL, Java, C#, JavaScript (React), HTML/CSS, Docker, Git, AWS, Azure"],
  ["ML & data", "pandas, NumPy, scikit-learn, PyTorch, TensorFlow"],
  ["NLP & LLMs", "spaCy, NLTK, Hugging Face, Llama, QLoRA, RAG, LangChain, ChromaDB, OpenAI and Claude APIs"],
  ["Languages", "Mandarin (native), English (proficient), French (conversational)"]
];
