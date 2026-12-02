const publications = [
  {
    year: 2027,
    type: "conference",
    title: "Distance-Decaying Core Decomposition",
    authors: ["Fanchen Bu", "Atsushi Miyauchi", "Yeongho Kim", "Jaewan Chun", "Kijung Shin", "Francesco Bonchi"],
    venue: "KDD 2027",
    keywords: ["Graph Mining", "Core Decomposition"],
    links: [{ label: "Paper" }, { label: "Code" }]
  },
  {
    year: 2027,
    type: "conference",
    title: "Modality-aware Selective Aggregation for Node Classification on Multimodal-attributed Graphs",
    authors: ["Yeongho Kim", "Soo Yong Lee", "Shinhwan Kang", "Sojeong Kim", "Buru Chang", "Kijung Shin"],
    venue: "AAAI 2027",
    keywords: ["Multimodal Graph Learning"],
    links: [{ label: "Paper" }, { label: "Code" }]
  },
  {
    year: 2026,
    type: "conference",
    typeLabel: "Conference",
    title: "TaLK: Text-attributed Graph Dataset Distillation via Coupling Language Model with Graph-Aware Kernel",
    authors: [
      "Yeongho Kim",
      "Yeonje Choi",
      "Kijung Shin"
    ],
    venue: "EMNLP 2026 Findings",
    keywords: ["Dataset Distillation", "Text-attributed Graph"],
    links: [
      { label: "Paper", url: "https://arxiv.org/abs/2606.22975" },
      { label: "Code", url: "https://github.com/thisis05/TaLK" }
    ]
  },
  {
    year: 2026,
    type: "journal",
    typeLabel: "Journal",
    title: "A Survey on Centrality and Importance Measures in Hypergraphs: Categorization and Empirical Insights",
    authors: ["Jaewan Chun*", "Fanchen Bu*", "Yeongho Kim", "Atsushi Miyauchi", "Francesco Bonchi", "Kijung Shin"],
    venue: "ACM Computing Surveys (SCI(E) Journal, 2026)",
    keywords: ["Hypergraph Mining"],
    links: [
      { label: "Paper", url: "https://arxiv.org/abs/2512.00107" },
      { label: "Code", url: "https://github.com/jaewan01/hypergraph-centrality-survey" }
    ]
  },
  {
    year: 2026,
    type: "conference",
    typeLabel: "Conference",
    title: "Pre-Deployment Advertisement Ranking under Data Scarcity via Context-Aware Criteria Generation with VLMs",
    authors: [
      "Kyungho Kim*",
      "Yeonje Choi*",
      "Gyurim Hwang",
      "Sejin Chung",
      "Hongseok Lee",
      "Myeong Ho Song",
      "Yeongho Kim",
      "Sunwoo Kim",
      "Jongha Lee",
      "Juyeon Kim",
      "Kijung Shin"
    ],
    venue: "ACL 2026 Industry Track",
    note: [
      { text: "Selected for oral presentation.", highlight: true },
      { text: " (A preliminary version appeared at " },
      { ref: "W1" },
      { text: ".)" }
    ],
    keywords: ["Multimodal Reasoning", "Marketing AI"],
    links: [
      { label: "Paper", url: "https://aclanthology.org/2026.acl-industry.28/" },
      { label: "Code", url: "https://github.com/K-Kyungho/ADvisor" }
    ]
  },
  {
    year: 2026,
    type: "workshop",
    typeLabel: "Workshop",
    title: "Context-Aware Criteria Generation with VLMs for Advertisement Ranking under Data Scarcity",
    authors: [
      "Kyungho Kim*",
      "Yeonje Choi*",
      "Gyurim Hwang",
      "Sejin Chung",
      "Hongseok Lee",
      "Myeong Ho Song",
      "Yeongho Kim",
      "Sunwoo Kim",
      "Jongha Lee",
      "Juyeon Kim",
      "Kijung Shin"
    ],
    venue: "ICLR 2026 DATA-FM Workshop",
    keywords: ["Multimodal Reasoning", "Marketing AI"],
    links: [
      { label: "Paper", url: "https://openreview.net/pdf?id=QnFwLLRyPV" },
      { label: "Code", url: "https://github.com/K-Kyungho/ADvisor" }
    ]
  },
  {
    year: 2026,
    type: "conference",
    typeLabel: "Conference",
    title: "Effective Dataset Distillation for Spatio-Temporal Forecasting with Bi-dimensional Compression",
    authors: ["Taehyung Kwon*", "Yeonje Choi*", "Yeongho Kim", "Kijung Shin"],
    venue: "ICDE 2026",
    keywords: ["Dataset Distillation", "Spatio-Temporal Forecasting"],
    links: [
      { label: "Paper", url: "https://arxiv.org/abs/2603.10410" },
      { label: "Code", url: "https://github.com/kbrother/STemDist" }
    ]
  },
  {
    year: 2025,
    type: "conference",
    typeLabel: "Conference",
    title: "Beyond Neighbors: Distance-Generalized Graphlets for Enhanced Graph Characterization",
    authors: ["Yeongho Kim", "Yuyeong Kim", "Geon Lee", "Kijung Shin"],
    venue: "WWW 2025",
    keywords: ["Graph Mining"],
    links: [
      { label: "Paper", url: "https://doi.org/10.1145/3696410.3714558" },
      { label: "Code", url: "https://github.com/thisis05/EDGE" }
    ]
  }
];

const escapeHTML = (value) =>
  String(value).replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#039;",
    '"': "&quot;"
  }[character]));

const escapeAttribute = (value) => escapeHTML(value).replace(/`/g, "&#096;");

const authorListFormat = new Intl.ListFormat("en-US", { style: "long", type: "conjunction" });

const formatAuthors = (authors) => authorListFormat.format(
  authors.map((name) => {
    const equalContribution = name.endsWith("*");
    const bareName = equalContribution ? name.slice(0, -1) : name;
    const label = escapeHTML(bareName);
    const displayName = bareName === "Yeongho Kim" ? `<strong class="me">${label}</strong>` : label;
    return equalContribution
      ? `${displayName}<sup title="Equal contribution">*</sup>`
      : displayName;
  })
);

const formatNote = (note) => {
  if (!note) return "";

  if (typeof note === "string") {
    return escapeHTML(note);
  }

  return note.map((part) => {
    if (part.ref) {
      return `<a class="note-ref" href="#pub-${escapeAttribute(part.ref)}">${escapeHTML(part.ref)}</a>`;
    }

    const text = escapeHTML(part.text || "");
    return part.highlight ? `<strong class="note-highlight">${text}</strong>` : text;
  }).join("");
};

const getPublicationPrefix = (type) => {
  const prefixes = {
    conference: "C",
    workshop: "W",
    journal: "J",
    preprint: "P"
  };

  return prefixes[type] || "O";
};

const getNumberedPublications = () => {
  const counters = {
    conference: 0,
    workshop: 0,
    journal: 0,
    preprint: 0
  };

  const numberedReversed = [...publications].reverse().map((publication) => {
    const type = publication.type;

    if (!Object.prototype.hasOwnProperty.call(counters, type)) {
      counters[type] = 0;
    }

    counters[type] += 1;

    return {
      ...publication,
      pubNumber: `${getPublicationPrefix(type)}${counters[type]}`
    };
  });

  return numberedReversed.reverse();
};

const numberedPublications = getNumberedPublications();
const publicationList = document.getElementById("publication-list");
const publicationStatus = document.getElementById("publication-status");
const filterButtons = [...document.querySelectorAll(".filter-btn")];

const renderPublicationLink = ({ label, url }) => {
  if (!url) {
    return `<button class="pub-link" type="button" disabled title="Not yet public" aria-label="${escapeAttribute(label)} (not yet public)">${escapeHTML(label)}</button>`;
  }

  return `<a class="pub-link" href="${escapeAttribute(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)}</a>`;
};

const renderPublication = (publication) => `
  <article class="pub-card" id="pub-${escapeAttribute(publication.pubNumber)}">
    <div class="pub-meta">
      <span class="pub-title-number">[${escapeHTML(publication.pubNumber)}]</span>
      <span class="pub-venue">${escapeHTML(publication.venue)}</span>
    </div>
    <h4 class="pub-title">${escapeHTML(publication.title)}</h4>
    <p class="pub-authors">${formatAuthors(publication.authors)}</p>
    ${publication.note ? `<p class="pub-note">${formatNote(publication.note)}</p>` : ""}
    ${publication.keywords?.length ? `
      <p class="pub-keywords">
        ${publication.keywords.map((keyword) => `<span class="pub-keyword">${escapeHTML(keyword)}</span>`).join("")}
      </p>` : ""}
    ${publication.links?.length ? `
      <div class="pub-links">
        ${publication.links.map(renderPublicationLink).join("")}
      </div>` : ""}
  </article>
`;

const renderPublications = (filter = "all") => {
  const visiblePublications = numberedPublications.filter((publication) =>
    filter === "all" || publication.type === filter
  );

  const groupedByYear = new Map();
  for (const publication of visiblePublications) {
    if (!groupedByYear.has(publication.year)) groupedByYear.set(publication.year, []);
    groupedByYear.get(publication.year).push(publication);
  }

  const html = [...groupedByYear.entries()]
    .sort(([firstYear], [secondYear]) => secondYear - firstYear)
    .map(([year, papers]) => `
      <div class="pub-year-group">
        <h3 class="pub-year">${escapeHTML(year)}</h3>
        <div class="pub-year-content">
          ${papers.map(renderPublication).join("")}
        </div>
      </div>
    `)
    .join("");

  publicationList.innerHTML = html || '<p class="pub-empty">No publications found for this filter.</p>';
  const count = visiblePublications.length;
  publicationStatus.textContent = `Showing ${count} publication${count === 1 ? "" : "s"}.`;
};

const selectFilter = (filter) => {
  filterButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
  });
  renderPublications(filter);
};

const revealPublication = (hash) => {
  const id = hash.slice(1);
  if (!numberedPublications.some((publication) => id === `pub-${publication.pubNumber}`)) return null;

  if (!document.getElementById(id)) selectFilter("all");
  return document.getElementById(id);
};

const setupPublicationFilters = () => {
  document.querySelector(".pub-toolbar").hidden = false;
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => selectFilter(button.dataset.filter));
  });

  // A research link may point to a paper outside the active filter.
  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#pub-"]');
    if (link) revealPublication(link.hash);
  });

  window.addEventListener("hashchange", () => {
    if (!document.getElementById(window.location.hash.slice(1))) {
      revealPublication(window.location.hash)?.scrollIntoView();
    }
  });
};

const setupMobileMenu = () => {
  const toggle = document.querySelector(".menu-toggle");
  const links = document.getElementById("nav-links");
  const closeMenu = () => toggle.setAttribute("aria-expanded", "false");

  toggle.hidden = false;
  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
  });

  links.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      closeMenu();
      toggle.focus();
    }
  });
};

renderPublications();
setupPublicationFilters();
setupMobileMenu();
document.getElementById("current-year").textContent = new Date().getFullYear();

const initialPaper = revealPublication(window.location.hash);
if (initialPaper) requestAnimationFrame(() => initialPaper.scrollIntoView({ behavior: "instant" }));
