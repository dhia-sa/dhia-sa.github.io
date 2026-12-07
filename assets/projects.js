// ============================================================
//  YOUR PROJECTS — edit this list to add / remove projects.
//  category: "Data Engineering" | "Analytics & BI" | "Data Science" | "Apps"
//  type:     "Case study" (internal, anonymized) | "Public" | "Coming soon"
//  link:     detail page (projects/xxx.html) or external URL
//  image:    optional, e.g. "assets/img/warehouse.png"
// ============================================================
const PROJECTS = [
    {
    title: "Indonesia Weather Data Pipeline",
    summary: "Daily pipeline for 10 Indonesian cities: Open-Meteo API → Postgres → dbt models & data tests → Streamlit dashboard, scheduled with GitHub Actions.",
    category: "Data Engineering",
    type: "Public",
    tags: ["Python", "PostgreSQL (Neon)", "dbt", "GitHub Actions", "Streamlit"],
    link: "projects/weather-pipeline.html",
  },
  {
    title: "Automated Data Warehouse Pipeline",
    summary: "Medallion (bronze/silver) warehouse orchestrated by 432 auto-triggered DataWorks nodes, unifying POS, ERP, API and spreadsheet data and saving users ~104 hours of manual work per week.",
    category: "Data Engineering",
    type: "Case study",
    tags: ["AnalyticDB (PostgreSQL)", "DataWorks", "Medallion", "Python", "SQL"],
    link: "projects/warehouse-pipeline.html",
  },
  {
    title: "SAP Business One → Warehouse Integration",
    summary: "Kafka-based pipeline moving 50 SAP B1 tables (sales, purchasing, inventory, finance, production, master data) into the bronze database on AnalyticDB, reconciled with Finance per document.",
    category: "Data Engineering",
    type: "Case study",
    tags: ["SAP B1", "Kafka", "AnalyticDB", "SQL", "Reconciliation"],
    link: "projects/sap-b1-integration.html",
  },
  {
    title: "Accounting API Integration (Accurate)",
    summary: "Python ETL on DataWorks pulling a sister company's Accurate accounting data (sales first) from a REST API gateway into the bronze database on AnalyticDB for PostgreSQL.",
    category: "Data Engineering",
    type: "Case study",
    tags: ["REST API", "Python", "DataWorks", "AnalyticDB"],
    link: "projects/accurate-integration.html",
  },
  {
    title: "Store Demand Forecasting with TimesFM",
    summary: "TimesFM + LightGBM daily forecast for every store and item, driving suggested orders. Backtest: 95.4% chain × day accuracy vs 89.4% for the old rule, even when forecast a month ahead.",
    category: "Data Science",
    type: "Case study",
    tags: ["TimesFM", "LightGBM", "Python", "Forecasting"],
    link: "projects/demand-forecasting.html",
  },
  {
    title: "Suggested Ordering System",
    summary: "Web app that calculates every store's daily order from the TimesFM forecast, physical stock and arrivals, with a 17:00 cut-off and revision workflow to supply chain. 99% of ordered quantity now runs through it.",
    category: "Data Science",
    type: "Case study",
    tags: ["Google Apps Script", "TimesFM", "Inventory", "Supply chain"],
    link: "projects/suggested-ordering.html",
  },
  {
    title: "B2B Consignment Portal",
    summary: "Web app for 700+ consignment partners: order → approval → allocation → handover → returns, with 5 server-scoped roles and hourly matching of every transfer against SAP B1. BRD, ERD and 200+ automated checks.",
    category: "Apps",
    type: "Case study",
    tags: ["Rust (axum)", "React", "MySQL", "SAP B1", "Alibaba Cloud"],
    link: "projects/b2b-consignment.html",
  },
  {
    title: "Stock-on-Hand by Expiry",
    summary: "Store web app where every store counts stock by days to expiry (H-0 to H-7) five times a day, with a live freshness dashboard, paperless return and product-request forms (PDF), and a feed into the warehouse.",
    category: "Apps",
    type: "Case study",
    tags: ["Google Apps Script", "Google Sheets", "DataWorks", "Operations"],
    link: "projects/soh-expiry.html",
  },
  {
    title: "Animal Shelter Dashboard",
    summary: "Power BI dashboard built for the Onyx Data DataDNA challenge.",
    category: "Analytics & BI",
    type: "Public",
    tags: ["Power BI", "DAX", "Data storytelling"],
    link: "https://datadna.onyxdata.co.uk/portfolios/animal-shelter-dashboard/",
  },
    {
    title: "E-commerce Analytics with dbt + DuckDB",
    summary: "~100k Olist orders modelled with dbt on DuckDB into a tested star schema and business marts (sales, delivery, RFM, cohorts, sellers) with 66 data tests and a Streamlit dashboard.",
    category: "Analytics & BI",
    type: "Public",
    tags: ["dbt", "DuckDB", "SQL", "Streamlit", "GitHub Actions"],
    link: "projects/ecommerce-analytics.html",
  },
  {
    title: "Tilik: Procurement Analytics Dashboard",
    summary: "Full-stack app for spend by category, weekly commodity prices with alerts and a 4-week forecast, vendor scorecards, and an AI \"ask your data\" assistant whose numbers are verified by the backend.",
    category: "Analytics & BI",
    type: "Public",
    tags: ["Rust (axum)", "React", "TypeScript", "SQLite", "AI Q&A"],
    link: "projects/tilik.html",
  },
];

// ------------------------------------------------------------
//  Rendering (no need to edit below)
// ------------------------------------------------------------
const TYPE_STYLE = {
  "Case study": "bg-amber-100 text-amber-800",
  "Public": "bg-emerald-100 text-emerald-800",
  "Coming soon": "bg-slate-200 text-slate-600",
};

function card(p) {
  const external = p.link.startsWith("http");
  const disabled = p.type === "Coming soon";
  return `
  <a ${disabled ? "" : `href="${p.link}"`} ${external ? 'target="_blank" rel="noopener"' : ""}
     class="group flex flex-col bg-slate-50 rounded-xl border border-slate-200 overflow-hidden ${disabled ? "opacity-70 cursor-default" : "hover:border-indigo-400 hover:shadow-lg transition"}">
    ${p.image ? `<img src="${p.image}" alt="${p.title}" class="h-40 w-full object-cover" />`
               : `<div class="h-2 bg-gradient-to-r from-indigo-500 to-sky-400"></div>`}
    <div class="p-5 flex flex-col flex-1">
      <div class="flex items-center justify-between text-xs mb-3">
        <span class="font-medium text-indigo-600">${p.category}</span>
        <span class="px-2 py-0.5 rounded-full font-medium ${TYPE_STYLE[p.type] || ""}">${p.type}</span>
      </div>
      <h3 class="font-semibold text-lg leading-snug ${disabled ? "" : "group-hover:text-indigo-600"}">${p.title}</h3>
      <p class="text-sm text-slate-600 mt-2 flex-1">${p.summary}</p>
      <div class="flex flex-wrap gap-1.5 mt-4">
        ${p.tags.map(t => `<span class="text-xs bg-white border border-slate-200 rounded px-2 py-0.5">${t}</span>`).join("")}
      </div>
    </div>
  </a>`;
}

function render(filter = "All") {
  const list = filter === "All" ? PROJECTS : PROJECTS.filter(p => p.category === filter);
  document.getElementById("project-grid").innerHTML = list.map(card).join("");
  document.querySelectorAll("#filters button").forEach(b => {
    const on = b.dataset.f === filter;
    b.className = "text-sm px-3 py-1.5 rounded-lg border " +
      (on ? "bg-indigo-600 text-white border-indigo-600" : "bg-white border-slate-300 hover:border-indigo-400");
  });
}

const cats = ["All", ...new Set(PROJECTS.map(p => p.category))];
document.getElementById("filters").innerHTML =
  cats.map(c => `<button data-f="${c}">${c}</button>`).join("");
document.querySelectorAll("#filters button").forEach(b => b.onclick = () => render(b.dataset.f));
render();

// skill chips
document.querySelectorAll("[data-chips]").forEach(el => {
  el.innerHTML = el.dataset.chips.split(",")
    .map(s => `<span class="bg-slate-100 rounded-md px-2.5 py-1">${s.trim()}</span>`).join("");
});
document.getElementById("year").textContent = new Date().getFullYear();
