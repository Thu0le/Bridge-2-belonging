const resources = [
  {
    name: "QuestBridge National College Match",
    category: "college-prep",
    label: "College prep",
    audience: "High school seniors",
    cost: "Free to apply",
    fit: "Connects high-achieving, low-income students with full four-year scholarships at partner colleges.",
    details: ["Strong fit for seniors with rigorous academics", "Includes college match, applications, and partner school pathways", "Start early because essays and recommendations matter"],
    url: "https://www.questbridge.org/",
    terms: "questbridge national college match full ride low income high school senior application essays partner colleges"
  },
  {
    name: "USC Bovard Scholars",
    category: "college-prep",
    label: "College prep",
    audience: "High school juniors",
    cost: "Free program",
    fit: "A college admissions support program for high-achieving students with financial need.",
    details: ["Offers admissions guidance, test prep, and application support", "Designed for students who want selective college options", "Good match for juniors preparing before senior year"],
    url: "https://bovardscholars.usc.edu/",
    terms: "usc bovard scholars college prep high school junior low income admissions test prep"
  },
  {
    name: "LEDA Scholars",
    category: "college-prep",
    label: "College prep",
    audience: "High school juniors",
    cost: "Free program",
    fit: "Supports exceptional public high school students from under-resourced backgrounds through college admissions and leadership development.",
    details: ["Includes an intensive summer institute", "Focuses on leadership, college access, and long-term advising", "Especially useful for students seeking community and structure"],
    url: "https://ledascholars.org/",
    terms: "leda scholars leadership enterprise diverse america college access low income public high school junior"
  },
  {
    name: "Thrive Scholars",
    category: "college-prep",
    label: "College prep",
    audience: "High school students",
    cost: "Free program",
    fit: "Helps high-achieving students from underrepresented communities prepare for top colleges and career pathways.",
    details: ["Combines academic preparation, admissions support, and career development", "Longer-term support continues into college", "Great for students who want a cohort model"],
    url: "https://www.thrivescholars.org/",
    terms: "thrive scholars high achieving low income underrepresented college prep career support cohort"
  },
  {
    name: "Matriculate",
    category: "mentorship",
    label: "Mentorship",
    audience: "High school juniors and seniors",
    cost: "Free advising",
    fit: "Pairs high-achieving, low-income high school students with trained college student advisors.",
    details: ["Useful for college list building and application planning", "Peer advising can make the process feel less lonely", "Strong fit if your school has limited counseling access"],
    url: "https://www.matriculate.org/",
    terms: "matriculate free college advising low income high school student peer mentor application support"
  },
  {
    name: "CollegePoint",
    category: "mentorship",
    label: "Mentorship",
    audience: "High-achieving students",
    cost: "Free advising",
    fit: "Offers virtual college advising for students from low- and moderate-income backgrounds.",
    details: ["Helps with applications, financial aid, and college lists", "Online advising is helpful if local resources are limited", "Best for students aiming for strong-fit four-year colleges"],
    url: "https://www.collegepoint.info/",
    terms: "collegepoint virtual advising low income high achieving college applications financial aid"
  },
  {
    name: "Jack Kent Cooke Foundation College Scholarship",
    category: "scholarships",
    label: "Scholarship",
    audience: "High school seniors",
    cost: "Scholarship",
    fit: "A major undergraduate scholarship for high-achieving students with financial need.",
    details: ["Can support tuition, living expenses, books, and fees", "Selection is competitive and values academic strength", "Strong essays and recommendations are important"],
    url: "https://www.jkcf.org/our-scholarships/college-scholarship-program/",
    terms: "jack kent cooke college scholarship low income high achieving high school senior financial need"
  },
  {
    name: "The Gates Scholarship",
    category: "scholarships",
    label: "Scholarship",
    audience: "High school seniors",
    cost: "Scholarship",
    fit: "A last-dollar scholarship for outstanding minority high school seniors from low-income households.",
    details: ["Covers eligible remaining cost after other aid", "Looks for leadership and academic achievement", "Plan ahead for multi-stage application rounds"],
    url: "https://www.thegatesscholarship.org/",
    terms: "gates scholarship pell eligible minority high school senior leadership full cost"
  },
  {
    name: "Dell Scholars",
    category: "scholarships",
    label: "Scholarship",
    audience: "High school seniors",
    cost: "Scholarship and support",
    fit: "Provides money, technology, and persistence support for students who have overcome barriers.",
    details: ["Often values grit, responsibilities, and persistence", "Includes non-financial college success support", "Strong fit for students balancing work, family, or obstacles"],
    url: "https://www.dellscholars.org/",
    terms: "dell scholars scholarship college persistence low income first generation high school senior support laptop"
  },
  {
    name: "APIASF Scholarship",
    category: "scholarships",
    label: "Scholarship",
    audience: "AANHPI students",
    cost: "Scholarship",
    fit: "Scholarships for Asian American, Native Hawaiian, and Pacific Islander students pursuing higher education.",
    details: ["Useful for students from AANHPI communities", "Awards can support many types of institutions", "Check eligibility windows and partner scholarship options"],
    url: "https://apiascholars.org/scholarship/",
    terms: "apiasf api scholars asian american native hawaiian pacific islander scholarship low income college"
  },
  {
    name: "Braven",
    category: "career",
    label: "Career",
    audience: "College students",
    cost: "Program support",
    fit: "Helps first-generation and low-income college students build career skills, networks, and confidence.",
    details: ["Focuses on career readiness and social capital", "Good match for college students preparing for internships", "Includes coaching, projects, and professional skills"],
    url: "https://bebraven.org/",
    terms: "braven career first generation low income college students internships professional network"
  },
  {
    name: "America Needs You",
    category: "career",
    label: "Career",
    audience: "First-generation college students",
    cost: "Fellowship support",
    fit: "Provides career development, mentorship, and professional networks for first-generation college students.",
    details: ["Useful for resume, interview, and internship preparation", "Pairs students with volunteer mentors", "Especially helpful for students building a professional network from scratch"],
    url: "https://www.americaneedsyou.org/",
    terms: "america needs you first generation college students career mentorship fellowship internships"
  },
  {
    name: "Rise First",
    category: "college-prep",
    label: "Resource hub",
    audience: "FGLI students",
    cost: "Free resources",
    fit: "A hub of resources, stories, and support for first-generation and low-income students.",
    details: ["Good starting point when you do not know what to search", "Includes student stories and practical resources", "Useful across high school and college transitions"],
    url: "https://risefirst.org/",
    terms: "rise first fgli first generation low income resource hub student stories college support"
  },
  {
    name: "FindHelp",
    category: "basic-needs",
    label: "Basic needs",
    audience: "Anyone in the U.S.",
    cost: "Free search",
    fit: "Searches by ZIP code for food, housing, transit, health, legal, and financial support.",
    details: ["Helpful for urgent local support", "Results depend on ZIP code", "Use with a trusted adult or advisor if you need help making calls"],
    url: "https://www.findhelp.org/",
    terms: "findhelp emergency aid food housing transit health local basic needs zip code"
  },
  {
    name: "The Jed Foundation",
    category: "wellness",
    label: "Wellness",
    audience: "Teens and young adults",
    cost: "Free resources",
    fit: "Mental health and suicide prevention resources for teens, college students, and families.",
    details: ["Good for learning warning signs and support options", "Includes resources for students and schools", "For immediate danger, call or text 988 in the U.S."],
    url: "https://jedfoundation.org/",
    terms: "jed foundation mental health college students teen wellness suicide prevention support"
  },
  {
    name: "988 Suicide & Crisis Lifeline",
    category: "wellness",
    label: "Crisis support",
    audience: "Anyone in the U.S.",
    cost: "Free, 24/7",
    fit: "Immediate, confidential support if you or someone else may be in crisis.",
    details: ["Call or text 988 in the United States", "Available 24/7", "Use right away if safety feels uncertain"],
    url: "https://988lifeline.org/",
    terms: "988 lifeline crisis mental health suicide prevention text call immediate help"
  }
];

const searchInput = document.querySelector("#searchInput");
const resultsGrid = document.querySelector("#resultsGrid");
const resultCount = document.querySelector("#resultCount");
const emptyState = document.querySelector("#emptyState");
const googleLink = document.querySelector("#googleLink");
const filters = [...document.querySelectorAll(".filter")];
const suggestions = [...document.querySelectorAll(".suggestions button")];
const searchForm = document.querySelector("#searchForm");

let activeFilter = "all";

const stopWords = new Set([
  "a", "about", "access", "an", "and", "any", "are", "can", "for", "from", "help",
  "i", "in", "is", "like", "me", "my", "of", "on", "or", "program", "programs",
  "resource", "resources", "student", "students", "that", "the", "to", "what", "with"
]);

const defaultOrder = [
  "QuestBridge National College Match",
  "USC Bovard Scholars",
  "LEDA Scholars",
  "Thrive Scholars",
  "Matriculate",
  "CollegePoint",
  "Jack Kent Cooke Foundation College Scholarship",
  "The Gates Scholarship",
  "Dell Scholars",
  "Braven",
  "America Needs You",
  "FindHelp",
  "The Jed Foundation",
  "988 Suicide & Crisis Lifeline"
];

function normalize(value) {
  return value.toLowerCase().replace(/[^a-z0-9 ]/g, " ");
}

function queryWords(query) {
  return normalize(query)
    .split(/\s+/)
    .filter((word) => word.length > 1 && !stopWords.has(word));
}

function scoreResource(resource, query) {
  if (!query) return resource.category === "college-prep" ? 3 : 1;
  const categoryHints = {
    "college-prep": ["college", "prep", "questbridge", "bovard", "leda", "thrive", "application", "admissions", "summer"],
    scholarships: ["scholarship", "scholarships", "financial", "aid", "money", "full", "ride", "tuition"],
    mentorship: ["mentor", "mentorship", "advisor", "advising", "guidance", "support"],
    career: ["career", "internship", "internships", "paid", "job", "network", "professional"],
    wellness: ["mental", "health", "therapy", "crisis", "wellness", "stress"],
    "basic-needs": ["emergency", "food", "housing", "transportation", "basic", "needs", "funds"]
  };
  const haystack = normalize(`${resource.name} ${resource.label} ${resource.fit} ${resource.audience} ${resource.terms} ${resource.details.join(" ")}`);
  const words = queryWords(query);
  return words.reduce((score, word) => {
    const exactNameHit = normalize(resource.name).includes(word) ? 3 : 0;
    const categoryHit = categoryHints[resource.category]?.includes(word) ? 3 : 0;
    if (haystack.includes(word)) return score + 2 + exactNameHit + categoryHit;
    return score;
  }, 0);
}

function categoryName(category) {
  const names = {
    "college-prep": "College prep",
    scholarships: "Scholarship",
    mentorship: "Mentorship",
    career: "Career",
    wellness: "Wellness",
    "basic-needs": "Basic needs"
  };
  return names[category] || category;
}

function googleSearchUrl(query) {
  const fallback = query || `${categoryName(activeFilter)} opportunities for first generation low income students`;
  return `https://www.google.com/search?q=${encodeURIComponent(`${fallback} FGLI students`)}`;
}

function renderCards(items) {
  resultsGrid.innerHTML = items
    .map((resource, index) => {
      const details = resource.details.map((detail) => `<li>${detail}</li>`).join("");
      const googleUrl = googleSearchUrl(resource.name);
      return `
        <article class="resource-card ${index < 3 ? "featured" : ""}" data-category="${resource.category}">
          <div class="card-top">
            <span class="tag">${resource.label}</span>
            <span class="tag">${resource.audience}</span>
          </div>
          <h3>${resource.name}</h3>
          <p>${resource.fit}</p>
          <ul class="details">${details}</ul>
          <div class="card-actions">
            <a class="visit-link" href="${resource.url}" target="_blank" rel="noreferrer">Visit site</a>
            <a class="google-card-link" href="${googleUrl}" target="_blank" rel="noreferrer">Web search</a>
          </div>
        </article>
      `;
    })
    .join("");
}

function updateResults() {
  const query = searchInput.value.trim();
  let matches = resources
    .filter((resource) => activeFilter === "all" || resource.category === activeFilter)
    .map((resource) => ({ resource, score: scoreResource(resource, query) }))
    .filter((item) => !query || item.score >= 2)
    .sort((a, b) => b.score - a.score || a.resource.name.localeCompare(b.resource.name))
    .map((item) => item.resource);

  if (!query && activeFilter === "all") {
    matches = [...matches].sort((a, b) => {
      const aIndex = defaultOrder.indexOf(a.name);
      const bIndex = defaultOrder.indexOf(b.name);
      return (aIndex === -1 ? 99 : aIndex) - (bIndex === -1 ? 99 : bIndex);
    });
  }

  renderCards(matches);
  resultCount.textContent = `${matches.length} result${matches.length === 1 ? "" : "s"}`;
  emptyState.hidden = matches.length > 0;
  resultsGrid.hidden = matches.length === 0;
  googleLink.href = googleSearchUrl(query);
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((filter) => filter.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    updateResults();
  });
});

suggestions.forEach((button) => {
  button.addEventListener("click", () => {
    searchInput.value = button.textContent.trim();
    searchInput.focus();
    updateResults();
  });
});

searchInput.addEventListener("input", updateResults);
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  updateResults();
  document.querySelector("#programs").scrollIntoView({ behavior: "smooth", block: "start" });
});

updateResults();
