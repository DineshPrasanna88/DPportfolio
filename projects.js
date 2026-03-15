// ============================================================
//  PROJECTS.JS — Edit this file to manage your portfolio
//  Add, remove, or update projects here.
//  Images go in: assets/images/your-project-folder/
// ============================================================

const PORTFOLIO_DATA = {

  owner: {
    name: "Dinesh Prasanna",
    title: "Power Platform Data Analyst · BI Developer · UI/UX Designer",
    tagline: "I design and build intelligent data ecosystems — combining the analytical precision of a Power BI developer with the systematic thinking of an automation architect and the visual sensibility of a UI/UX designer.",
    email: "dinesh.prasannauk@gmail.com",
    phone: "8270560206",
    location: "Bangalore, India",
    linkedin: "https://linkedin.com/in/dineshprasanna-rv",
    twitter: "https://twitter.com/Dineshp27248699",
    // ← Put your photo in assets/images/ and update this path
    photo: "assets/images/profile.jpg",
    cert: "PL-900 Microsoft Power Platform Fundamentals",
    stats: [
      { num: "14+", label: "Years Experience" },
      { num: "40%+", label: "Effort Reduced" },
      { num: "4", label: "Countries Deployed" },
      { num: "10+", label: "PP Solutions" }
    ]
  },

  // ============================================================
  //  PROJECTS ARRAY — Each object = one project card + page
  //  slug: used as the URL  →  projects/your-slug.html
  //  images: paths relative to root, e.g. "assets/images/proj1/screen1.jpg"
  //          First image = thumbnail on the card
  // ============================================================
  projects: [
    {
      slug: "power-platform-aecom",
      num: "01",
      client: "AECOM",
      period: "2022 — Present",
      category: "Power Platform",
      title: "Power Platform & UI/UX Projects",
      subtitle: "Enterprise dashboards, automation flows, and SharePoint solutions across 4 countries",
      description: "Leading Power Platform, SharePoint, and UI/UX initiatives to deliver enterprise-level dashboards and process automations. Enabled real-time leadership insights and eliminated operational bottlenecks through automation, driving major reductions in reporting and approval effort. Work across different projects and platforms — Excel, Power BI, Power Automate, Power Apps, SharePoint Web, SPFx, and Figma and Miro.",
      highlights: [
        "Deployed Power BI dashboards for GBS Tower Sites across 4 countries",
        "Built Power Automate approval chains with email/Teams notifications",
        "Delivered Canvas & Model-Driven Power Apps on Dataverse",
        "Prototyped all solutions in Miro (wireframes) then built in Figma",
        "Implemented UI Path & VBA automation for data ingestion",
        "Reduced reporting cycle time by 40%+ through end-to-end automation"
      ],
      tags: ["Power BI", "Power Automate", "Power Apps", "SharePoint", "Figma", "Miro", "VBA", "UI Path"],
      // Add your screenshot filenames here after uploading to assets/images/power-platform-aecom/
      images: [],
      icon: "📊",
      color: "#00e5c8"
    },
    {
      slug: "sharepoint-gbs-tower",
      num: "02",
      client: "AECOM · India · Manila · US · Romania",
      period: "2022 — Present",
      category: "SharePoint & Dev",
      title: "SharePoint Architecture — GBS Tower Sites",
      subtitle: "Multi-region intranet hub with SPFx, RBAC governance and Power Automate workflows",
      description: "Led end-to-end architecture and deployment of SharePoint Online site collections for AECOM's GBS Major Tower Sites across 4 countries. Sites serve as the central intranet and knowledge hub — with custom SPFx components, role-based governance, and Power Automate-integrated workflows.",
      highlights: [
        "Architected SharePoint Online site collections across India, Manila, US, and Romania",
        "Developed SPFx custom web parts & extensions tailored per business unit",
        "Configured content types, managed metadata & term store taxonomy",
        "Integrated Power Automate workflows with SharePoint approval processes",
        "Designed regional intranet portals for communication & knowledge sharing",
        "Enforced governance — RBAC, auditing configurations, compliance policies"
      ],
      tags: ["SharePoint Online", "SPFx", "Power Automate", "RBAC", "Site Architecture", "Taxonomy", "LUMA"],
      images: [],
      icon: "🏗️",
      color: "#00bfa5"
    },
    {
      slug: "command-center-capgemini",
      num: "03",
      client: "Capgemini Technology Services",
      period: "2015 — 2022",
      category: "RPA & Automation",
      title: "Command Center & RPA Automation",
      subtitle: "Full lifecycle of operational reporting and RPA delivery for multiple client accounts",
      description: "As Process Lead at Capgemini's Trichy Command Center, owned the full lifecycle of operational reporting and Power Platform delivery for multiple client accounts — delivering dashboards and executing RPA automation projects that transformed manual workloads into automated pipelines.",
      highlights: [
        "Managed end-to-end query handling & escalations as IC and team lead",
        "Designed operational dashboards (daily/weekly/monthly) for multiple client accounts",
        "Delivered RPA automation projects via Ui Path, significantly reducing manual workloads",
        "Built Power BI for team data capture and business reporting integration",
        "Created SLA scorecards, KPI decks and trend analysis reports",
        "Handled new project requests and supported team with data management"
      ],
      tags: ["UI Path", "Power BI", "Power Automate", "Excel", "KPI Dashboards", "SLA Reporting"],
      images: [],
      icon: "🤖",
      color: "#ff6b35"
    }
  ]

};
