/**
 * Single source of truth for projects.
 *
 * The index (app/projects) and the detail route (app/projects/[id]) both read
 * this array. They used to keep separate copies, which drifted: a card read
 * "Sim-DSE" and opened a page titled "Multi-Agent Negotiation for
 * Human-Centric Vehicle Configuration", and the same work was dated 2025 here
 * and 2026 in data/research-graph.ts.
 *
 * `areas` matches the three areas of the hero graph, so the index filter and
 * the graph speak one taxonomy instead of two.
 */

import type { AreaId } from "@/data/research-graph";

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectFigure {
  src: string;
  /** Still for an .mp4 `src`, which plays as a silent loop. */
  poster?: string;
  width: number;
  height: number;
  /** Printed under the figure, after its bold label ("Figure 2."). */
  label: string;
  caption: string;
  alt: string;
}

export interface ProjectTable {
  label: string;
  caption: string;
  /** Column headings. The first column is the row group. */
  columns: string[];
  groups: {
    name: string;
    rows: { name: string; url?: string; cells: string[] }[];
  }[];
}

/** One headed block of the detail page: text, then table, then figure. */
export interface ProjectSection {
  heading: string;
  paragraphs?: string[];
  points?: { lead?: string; text: string }[];
  /** Paragraphs that follow the points. */
  closing?: string[];
  table?: ProjectTable;
  figure?: ProjectFigure;
}

export interface Project {
  id: number;
  /** Full title. Must match the graph node and the detail page heading. */
  title: string;
  year: number;
  /** One reader-facing question, ~12 words. This is the index line. */
  question: string;
  /** Where the work was done. The index shows this when there is no outcome. */
  context?: string;
  /** The credential an academic reader ranks by. Index shows the first. */
  outcomes?: string[];
  status: "In progress" | "Completed";
  areas: AreaId[];
  /** Longer lede, used at the top of the detail page. */
  summary: string;
  sections: ProjectSection[];
  /** Detail-page hero. */
  image?: string;
  /**
   * Set when `image` is a chart rather than a screenshot: the detail page then
   * shows it whole at its own aspect ratio instead of cropping it to the 16:9
   * hero frame, which cut the axis labels off a data figure. Pixel size of
   * `image`, so the frame reserves the right height before it loads.
   */
  figure?: {
    width: number;
    height: number;
    label?: string;
    caption?: string;
    alt?: string;
  };
  /** 480px-wide index thumbnail. Omit when no honest figure exists. */
  thumb?: string;
  /** Shown under "More figures", in order. */
  images?: ProjectFigure[];
  technologies?: string[];
  links?: ProjectLink[];
}

export const PROJECTS: Project[] = [
  {
    id: 9,
    title: "HALLMARK",
    year: 2026,
    question:
      "Which citation verifier should a venue trust, and under whose definition of a hallucination?",
    context: "ELLIS Institute Tübingen & Max Planck Institute for Intelligent Systems",
    outcomes: ["In preparation for TMLR"],
    status: "In progress",
    areas: ["ai", "decisions"],
    summary:
      "Venues now screen submissions for hallucinated citations, but many of the available checkers were released without a shared evaluation. HALLMARK tests them on 2,520 labeled references and shows that the ranking depends on which venue's definition you apply.",
    sections: [
      {
        heading: "A benchmark and taxonomy",
        paragraphs: [
          "HALLMARK has 2,520 BibTeX entries, 1,010 valid and 1,510 hallucinated. The hallucinated ones cover 14 types, from a DOI that does not resolve to a real title with one word changed. Each entry also carries six sub-test labels (DOI, title, authors, venue, fields, cross-database agreement), so a result shows which kind of error a verifier misses (Figure 1). Separate splits cover recent papers, a second domain, and hallucinated citations found in published papers.",
        ],
      },
      {
        heading: "Three ways verifiers fail",
        paragraphs: [
          "A person has to check every flag, so the false-positive rate decides whether a verifier is usable.",
        ],
        points: [
          {
            lead: "Lookups add false alarms.",
            text: "Agents with five tool calls catch 96–98% of hallucinations but wrongly flag 43–47% of valid references. Our rule-based verifier, bibtex-updater, which we developed alongside the benchmark, catches 82% and wrongly flags 4%.",
          },
          {
            lead: "Precision drops at realistic rates.",
            text: "If 2% of references are hallucinated, the best zero-shot LLM is right about one flag in 6, and the worst about one in 40.",
          },
          {
            lead: "Trust expires with the training cutoff.",
            text: "On papers from 2024–2025, 8 of 12 LLMs flag 59–89% of valid references.",
          },
        ],
      },
      {
        heading: "Re-scoring under any definition",
        paragraphs: [
          "Most venues punish hallucinated citations without defining them (Table 1). ICML 2026 and EMNLP 2026 do define them, and they disagree: a real paper with swapped authors counts at EMNLP but not at ICML.",
          "Per-type labels let us re-score every verifier under either rule. The two venues rank 13 of 19 configurations differently (Figure 2). Gemini 2.5 Pro is 2nd under ICML and 9th under EMNLP, while bibtex-updater is 10th and 1st.",
        ],
        table: {
          label: "Table 1.",
          caption:
            "Venue policies on hallucinated references, grouped by how precisely they define the term. Checked 14 November 2026.",
          columns: ["Policy", "Venue", "What counts as hallucinated", "Action"],
          groups: [
            {
              name: "Operational definition",
              rows: [
                {
                  name: "ICML 2026",
                  url: "https://icml.cc/Conferences/2026/AreaChairInstructions",
                  cells: [
                    "No document with a nearby title exists, no evidence the venue exists, or authors added who did not write the work. A real paper with a wrong venue, swapped authors or a few missing authors does not count.",
                    "Area chairs alert program chairs at two references, or one plus other evidence. Review continues.",
                  ],
                },
                {
                  name: "EMNLP 2026",
                  url: "https://2026.emnlp.org/statement-on-the-paper-integrity-policy/",
                  cells: [
                    "Title does not exist, or author list at least half wrong.",
                    "Desk rejection at one non-existent title or three author-mismatched references.",
                  ],
                },
              ],
            },
            {
              name: "Description only",
              rows: [
                {
                  name: "ICLR 2026",
                  url: "https://blog.iclr.cc/2026/03/31/a-retrospective-on-the-iclr-2026-review-process/",
                  cells: [
                    "“Documents that didn't exist and/or contained egregiously incorrect bibliographic information.”",
                    "Desk rejection of papers with confirmed hallucinations.",
                  ],
                },
              ],
            },
            {
              name: "Sanction, no definition",
              rows: [
                {
                  name: "ACL 2026",
                  url: "https://2026.aclweb.org/acl_statement/",
                  cells: ["Not defined.", "Grounds for desk rejection."],
                },
                {
                  name: "NeurIPS 2026",
                  url: "https://neurips.cc/Conferences/2026/MainTrackHandbook",
                  cells: ["Not defined.", "Code of Conduct violation."],
                },
                {
                  name: "CVPR 2026",
                  url: "https://cvpr.thecvf.com/Conferences/2026/AuthorGuidelines",
                  cells: ["“Non-existent material.”", "Rejection."],
                },
                {
                  name: "AAAI-27",
                  url: "https://aaai.org/conference/aaai/aaai-27/main-technical-track-call/",
                  cells: ["“Non-existent references.”", "Sanctions."],
                },
              ],
            },
            {
              name: "No reference-specific rule",
              rows: [
                {
                  name: "ICLR 2027",
                  url: "https://iclr.cc/Conferences/2027/AIPolicyForAuthors",
                  cells: [
                    "LLM-produced falsehoods in general.",
                    "Not stated for references.",
                  ],
                },
              ],
            },
          ],
        },
        figure: {
          src: "/images/projects/hallmark_venue_slope.svg",
          width: 1509,
          height: 701,
          label: "Figure 2.",
          caption:
            "Verifier rank as shipped and under the ICML 2026 and EMNLP 2026 definitions. Bold: the four zero-shot LLMs whose two venue ranks differ most. Dashed: configurations that use bibtex-updater (BTU). Four configurations that rank 16th to 19th in all three columns are left out.",
          alt: "Slope chart of 15 verifier configurations ranked three ways. Gemini 2.5 Pro goes from 12th as shipped to 2nd under ICML and 9th under EMNLP; bibtex-updater goes from 4th to 10th to 1st.",
        },
      },
    ],
    image: "/images/projects/hallmark_per_type.webp",
    figure: {
      width: 2236,
      height: 1530,
      label: "Figure 1.",
      caption:
        "Detection rate of each verifier on the 14 hallucination types, grouped by difficulty tier.",
      alt: "Heatmap of detection rates for 14 verifiers across 14 hallucination types in three difficulty tiers.",
    },
    thumb: "/images/projects/thumbs/hallmark_venue_slope.webp",
    technologies: ["Python", "GEPA", "OpenRouter"],
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2607.18360" },
      { label: "GitHub", url: "https://github.com/rpatrik96/hallmark" },
      {
        label: "Interactive companion",
        url: "https://rpatrik96.github.io/hallmark/",
      },
    ],
  },
  {
    id: 1,
    title:
      "Multi-Agent Negotiation for Human-Centric Vehicle Configuration (Sim-DSE)",
    year: 2026,
    question: "How do automated vehicles resolve conflicting passenger needs?",
    context: "Porsche Human-Centered AI Research",
    /*
     * Two papers, one system, so one project page. The AutomotiveUI poster is
     * the accepted outcome and leads; the Whose Preferences Survive? paper is in preparation for ACL 2027.
     * Authorship differs between them — equal contribution on one, sole on the
     * other — and /publications is where that distinction is carried.
     */
    outcomes: [
      "AutomotiveUI '26 Adjunct (Works in Progress)",
      "Whose Preferences Survive?, in preparation for ACL 2027",
    ],
    status: "In progress",
    areas: ["ai", "decisions"],
    summary:
      "Each occupant of an automated vehicle gets an AI agent that argues for their preferences, and the agents negotiate the cabin settings together.",
    sections: [
      {
        heading: "The question",
        paragraphs: [
          "Autonomous vehicles handle the road, but not the room. If one passenger wants to sleep (dim lights, silence) while another works (bright lights, conference call), how should the system decide?",
        ],
      },
      {
        heading: "Agents that negotiate",
        paragraphs: [
          "I built a system where a large language model (LLM) agent represents each occupant and argues for their preferences. The agents negotiate the cabin settings in natural language, for example: \"Lower volume to 15% for sleeping Passenger A, maintain ambient lighting for reading Passenger B.\"",
          "The design space has three axes:",
        ],
        points: [
          { lead: "User action.", text: "What occupants are doing, such as sleeping, reading, or working." },
          { lead: "System reaction.", text: "How the vehicle responds, such as adjusting a seat or changing the climate." },
          { lead: "Reasoning.", text: "The agents' explanation for that response in context." },
        ],
      },
      {
        heading: "Do people agree with the agents?",
        paragraphs: [
          "I validated the system in two steps. Simulation experiments tested its decisions in realistic scenarios, and a survey asked participants whether the agents' reasoning matched human expectations. Participants accepted 96% of the scenarios.",
          "I then built an NLP pipeline to analyze the rationales that participants agreed with. It extracts normalized verb-object phrases from each rationale and clusters them by meaning with sentence embeddings and BERTopic. Weighting frequent phrases and filtering out generic preference language showed which contextual factors lay behind the decisions (Figure 1).",
        ],
      },
      {
        heading: "A model for the car",
        paragraphs: [
          "For a field test, I trained a compact in-car decision model in three stages:",
        ],
        points: [
          { lead: "Supervised fine-tuning", text: "on the scenarios participants accepted (\"Yes\") taught it to generate structured cabin settings with clear rationales." },
          { lead: "A revision step", text: "in the style of Chain-of-Hindsight used the rejected (\"No\") scenarios to teach targeted corrections." },
          { lead: "KTO preference alignment", text: "on balanced Yes/No labels moved its outputs toward what people accept." },
        ],
        closing: [
          "I evaluated the model in a field test with interaction design experts at Porsche.",
        ],
      },
      {
        heading: "Papers",
        points: [
          { lead: "Sim-DSE: Mediating Multi-User Automations in Cars through Simulation-Augmented Decision Space Exploration.", text: "AutomotiveUI '26 Adjunct (Works in Progress), co-first authored with Jan Henry Belz. It uses simulation and a survey to map the decision space into design guidelines." },
          { lead: "Whose Preferences Survive When LLM Agents Negotiate a Shared Space?", text: "Sole-authored, in preparation for ACL 2027. It asks whose preferences survive when the agents negotiate over a shared cabin." },
        ],
      },
    ],
    image: "/images/projects/reasoning_cluster.webp",
    figure: {
      width: 1800,
      height: 788,
      label: "Figure 1.",
      caption:
        "Semantic map of the phrases in the agents' reasoning, grouped by object (the 15 most frequent).",
      alt: "Scatter plot of reasoning phrases with labeled groups such as glare, temperature, noise, sleeper, and focus.",
    },
    thumb: "/images/projects/thumbs/reasoning_cluster.webp",
    images: [
      {
        src: "/images/projects/porsche_question.webp",
        width: 1800,
        height: 1013,
        label: "Figure 2.",
        caption:
          "The four research questions and how the parts of the study connect: decision space, agent simulation, human evaluators, and field study.",
        alt: "Diagram linking the decision space, agent simulation, human evaluators, and field study.",
      },
      {
        src: "/images/projects/porsche_consensus.webp",
        width: 1800,
        height: 1010,
        label: "Figure 3.",
        caption:
          "How the agents reach consensus: they take turns in a round-robin group chat, and an aggregator turns the discussion into one cabin setting.",
        alt: "Diagram of agents taking turns and passing the result to an aggregator.",
      },
    ],
    technologies: ["Python", "Autogen", "Model Context Protocol"],
    links: [
      { label: "Sim-DSE (AutomotiveUI)", url: "/publications#sim-dse" },
      { label: "Whose Preferences Survive? (in preparation)", url: "/publications#agent-norms" },
      {
        label: "Slides",
        url: "https://docs.google.com/presentation/d/11icBSOa2cB54j50gHfyy2_zW2EXgIT9zrvkm9vqrVJM/edit?usp=sharing",
      },
    ],
  },
  {
    id: 2,
    title: "Preferential Bayesian Optimization (PBO)",
    year: 2024,
    question:
      "Can preference learning model an expert's intuition, and does bias break it?",
    context: "Bosch Center for Artificial Intelligence",
    status: "Completed",
    areas: ["ai", "decisions"],
    summary:
      "Preferential Bayesian Optimization learns a latent utility function from pairwise human judgments. I tested what happens to it when the human is not rational.",
    sections: [
      {
        heading: "Tuning by feel",
        paragraphs: [
          "Industrial machinery often has many parameters to tune. Expert operators rely on intuition and \"feel,\" which are hard to quantify and take time and resources. Standard optimization algorithms fail here because there is no clear mathematical objective to maximize.",
        ],
      },
      {
        heading: "Asking which setting is better",
        paragraphs: [
          "At the Bosch Center for Artificial Intelligence (BCAI), I used Preferential Bayesian Optimization (PBO) for this problem. The algorithm shows the operator two machine settings and asks which one feels better. From these pairwise answers it builds a latent utility function of the operator's preferences and converges step by step on the best setting.",
        ],
      },
      {
        heading: "When the human is biased",
        paragraphs: [
          "Most PBO research assumes the human is rational. I tested that assumption in simulation by making a fixed share of the pairwise answers wrong, from 1% to 10%. Once more than 1% were wrong, the algorithm could no longer learn the preference accurately. PBO with real people therefore needs a way to detect and correct bias.",
        ],
      },
    ],
    image: "/images/projects/forrester_loop.webp",
    figure: {
      width: 1800,
      height: 644,
      label: "Figure 1.",
      caption:
        "The optimization loop on a one-dimensional test function after 100 observations. The red marker is the point the algorithm would try next.",
      alt: "Line chart of a posterior mean with its uncertainty band, the true objective, the observations, and the acquisition function.",
    },
    thumb: "/images/projects/thumbs/forrester_loop.webp",
    images: [
      {
        src: "/images/projects/3_2_bosch_use_case_best.webp",
        width: 1200,
        height: 800,
        label: "Figure 2.",
        caption:
          "Best value found on Bosch's industrial benchmark (20 trials). EUBO and qEUBO learn from pairwise preferences only and beat random search. Standard BO, which sees the objective directly, is shown for comparison.",
        alt: "Line chart of best observed value against number of queries for four methods.",
      },
      {
        src: "/images/projects/3_6d_ackley_regret_bias.webp",
        width: 1200,
        height: 800,
        label: "Figure 3.",
        caption:
          "Regret of qEUBO on the 6-dimensional Ackley function at three bias levels, using the logistic error model from earlier work (50 trials). Lower is better, and the three levels overlap here.",
        alt: "Line chart of log regret against number of queries at three bias levels.",
      },
      {
        src: "/images/projects/3_ackley_bias.webp",
        width: 1200,
        height: 800,
        label: "Figure 4.",
        caption:
          "The same benchmark at the highest bias level only.",
        alt: "Line chart of log regret against number of queries at the highest bias level.",
      },
    ],
    technologies: ["Python", "BoTorch"],
    links: [
      { label: "Paper", url: "/pbo.pdf" },
      {
        label: "Slides",
        url: "https://docs.google.com/presentation/d/11JYZppfOevN_nZ8ZwXHcLriLgCKFmFgtKankOOoUSXw/edit?usp=sharing",
      },
    ],
  },
  {
    id: 3,
    title: "Student Dropout Prediction (Kalman Filter)",
    year: 2023,
    question:
      "Can we flag STEM students at risk of dropping out early enough to act?",
    context: "University of Tübingen Methods Center",
    status: "Completed",
    areas: ["society", "ai"],
    summary:
      "A Kalman filter models each student's engagement as it changes over time and identifies at-risk students weeks before they drop out.",
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Dropout rates in STEM fields are persistently high. As a Research Assistant at the University of Tübingen Methods Center, I developed a dropout prediction model in a project supported by the Ministry of Education of Baden-Württemberg.",
        ],
      },
      {
        heading: "Engagement as a trajectory",
        paragraphs: [
          "I used multivariate time-series analysis, specifically Kalman filters, to model how each student's engagement changes over time. The model also includes psychometric data from longitudinal questionnaires: latent characteristics such as ability, motivation, and stress.",
        ],
      },
      {
        heading: "An early warning",
        paragraphs: [
          "The model identifies at-risk students weeks before they drop out, which gives educators time to offer personalized support.",
        ],
      },
    ],
    image: "/images/projects/lyra_analysis.webp",
    figure: {
      width: 1658,
      height: 1414,
      label: "Figure 1.",
      caption:
        "Dashboard view for instructors (in German): average dropout risk over the course, with one at-risk student in pink, and the weekly survey responses below.",
      alt: "Dashboard with a dropout-risk line chart above a bar chart of weekly survey responses.",
    },
    thumb: "/images/projects/thumbs/lyra_analysis.webp",
    links: [
      {
        label: "Related Paper",
        url: "/forecasting_intraindividual_changes_of_affective_states_taking_into_account_interindividual_differences_using_intensive_longitudinal_data_from_a_university_student_dropout_study_in_math.pdf",
      },
    ],
  },
  {
    id: 4,
    title: "Automatic Labeling Model",
    year: 2023,
    question:
      "Can a fine-tuned classifier replace manual annotation in a review pipeline?",
    context: "KakaoStyle internship",
    status: "Completed",
    areas: ["ai"],
    summary:
      "An automated labeling pipeline that replaced the Data Science team's manual review tagging, with a web tool that stakeholders could run themselves.",
    sections: [
      {
        heading: "The bottleneck",
        paragraphs: [
          "KakaoStyle, a leading South Korean e-commerce platform, launched a feature that lets users filter reviews by clothing attributes such as \"Fit\" and \"Length.\" Training the model behind it required thousands of labeled reviews, and the Data Science team was labeling them by hand, which slowed down product development.",
        ],
      },
      {
        heading: "The labeling model",
        paragraphs: [
          "I noticed this gap and built an automated labeling pipeline to replace the manual process. I fine-tuned a BERT model on internal review datasets to classify both general sentiment (Positive/Neutral/Negative) and domain-specific attributes (e.g., \"True to size\").",
        ],
      },
      {
        heading: "A tool anyone could run",
        paragraphs: [
          "I wrapped the model in a Streamlit web interface (Figure 1). Stakeholders upload a raw CSV and get back a fully labeled dataset, so their job changed from tagging reviews to checking the labels.",
        ],
      },
    ],
    image: "/images/projects/labeling.webp",
    figure: {
      width: 1600,
      height: 763,
      label: "Figure 1.",
      caption:
        "The labeling tool. Review text is blurred.",
      alt: "Dark web app with a CSV upload box above a table of labeled review clauses.",
    },
    thumb: "/images/projects/thumbs/labeling.webp",
    technologies: ["Python", "Streamlit"],
  },
  {
    id: 5,
    title: "COVID-19 Data Analysis A to Z",
    year: 2021,
    question:
      "What does public COVID-19 data leave out, and what does that omission cost?",
    outcomes: ["Donated to the National Public Library of Korea"],
    context: "International Open Data Day 2021",
    status: "Completed",
    areas: ["society", "decisions"],
    summary:
      "We scraped and mapped alternative datasets to see how South Korea's screening clinics and critical-care beds were distributed, and traced infection clusters to their media coverage.",
    sections: [
      {
        heading: "The data gap",
        paragraphs: [
          "At the height of the pandemic, public attention was on infection rates, and little was known about the healthcare infrastructure behind them. My team found that the limited public APIs made it impossible to analyze healthcare capacity in depth, so we scraped alternative datasets to audit the government's response.",
        ],
      },
      {
        heading: "Where the clinics and beds were",
        paragraphs: [
          "Screening clinics look clustered around Seoul when you count them, but the picture reverses once you adjust for population. The capital area had about 0.8 clinics per 100,000 residents, against 1.5 in the rest of the country, and small rural counties had the most (Figure 1). National guidelines did not say how clinics should be staffed or equipped.",
          "We also compared the critical-care beds each region had with the number it was likely to need. In the capital area, beds fell short from 12 to 22 December 2020, as cases surged (Figure 2).",
        ],
      },
      {
        heading: "Tracing clusters to the news",
        paragraphs: [
          "To counter misinformation, I built a timeline of policy changes (Figure 3) and an interactive chart that links mass infection clusters to their media coverage (Figure 4). Together they gave the public a fact-based timeline of the crisis.",
        ],
      },
      {
        heading: "From analysis to archive",
        paragraphs: [
          "I presented our policy recommendations at International Open Data Day 2021 (Figure 5), supported by the Open Knowledge Foundation and the Ministry of the Interior and Safety. The project was donated to the National Public Library of Korea as a digital record of the crisis, the library's first non-governmental digital archive entry.",
        ],
      },
    ],
    image: "/images/projects/covid_clinics.svg",
    figure: {
      width: 2477,
      height: 1584,
      label: "Figure 1.",
      caption:
        "COVID-19 screening clinics by municipality: the number of clinics (left) and clinics per 100,000 residents (right). The capital area is Seoul, Incheon, and Gyeonggi.",
      alt: "Two maps of South Korea shaded by municipality. Per resident, the capital area is among the lightest regions.",
    },
    thumb: "/images/projects/thumbs/covid_clinics.webp",
    images: [
      {
        src: "/images/projects/covid_beds.svg",
        width: 2477,
        height: 1123,
        label: "Figure 2.",
        caption:
          "Available critical-care beds in the capital area minus the estimated need, November 2020 to February 2021. Need is set at 2.5% of daily new cases, slightly above the 2.2% severe-case rate in government briefings. Days without published bed counts are blank.",
        alt: "Bar chart that dips below zero between 12 and 22 December 2020.",
      },
      {
        src: "/images/projects/covid_policy.svg",
        width: 2477,
        height: 1555,
        label: "Figure 3.",
        caption:
          "Daily new cases in South Korea with the government's distancing levels (top) and main testing and mask policies.",
        alt: "Line chart of daily cases from March 2020 to February 2021 under two bands of distancing levels.",
      },
      {
        src: "/images/projects/covid_seoul.svg",
        width: 2477,
        height: 1152,
        label: "Figure 4.",
        caption:
          "Daily new cases in Seoul. Each red dot is an event we linked to its news coverage; six are labeled.",
        alt: "Line chart of daily cases in Seoul with 18 marked events.",
      },
      {
        src: "/images/projects/covid_talk.mp4",
        poster: "/images/projects/covid_talk_poster.webp",
        width: 1576,
        height: 886,
        label: "Figure 5.",
        caption:
          "Our team's talk at Open Data Day in Korea 2021, demonstrating the interactive version of Figure 4 (no sound).",
        alt: "Video of a presenter in a face mask at a microphone, beside a slide where a cursor moves over a chart of daily cases in Seoul.",
      },
    ],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/Open-Knowledge-Korea/covid-19-our-memory/tree/master/covid19-atoz/topic-1",
      },
      {
        label: "Press",
        url: "https://www.nl.go.kr/EN/contents/EN10700000000.do?schFld=0&schStr=Chung&schOpt5=NLNE&schM=view&page=1&ordFld=regdt&ordBy=DESC&viewCount=9&id=42008&schBdcode=&schGroupCode=",
      },
      {
        label: "YouTube presentation (Korean)",
        url: "https://www.youtube.com/watch?v=L3i_Rng3i5s&ab_channel=NIA%ED%95%9C%EA%B5%AD%EC%A7%80%EB%8A%A5%EC%A0%95%EB%B3%B4%EC%82%AC%ED%9A%8C%EC%A7%84%ED%9D%A5%EC%9B%90",
      },
      { label: "Slides (Korean)", url: "/slides/team135/" },
    ],
  },
  {
    id: 6,
    title: "COVID-19: Our Memory",
    year: 2020,
    question:
      "Does disaster inequality exist, and can we capture what people mobilize for?",
    outcomes: ["Donated to the National Public Library of Korea"],
    status: "Completed",
    areas: ["society"],
    summary:
      "Text mining, correlation analysis, and news archiving of public discourse early in the pandemic, to find which demographics expressed distress and how.",
    sections: [
      {
        heading: "Disaster inequality",
        paragraphs: [
          "Disasters often deepen existing divides. Starting from the sociological concept of \"disaster inequality,\" my team set out to capture what the South Korean public was mobilizing for, in real time, during the early onset of COVID-19.",
        ],
      },
      {
        heading: "Reading the petitions",
        paragraphs: [
          "We built the project at a national hackathon. We collected petition data, analyzed it with text mining (Figure 2) and statistical correlation analysis, and archived news coverage. This let us identify which demographics expressed distress and how.",
        ],
      },
      {
        heading: "What we found",
        paragraphs: [
          "The analysis gave quantitative evidence of the \"poverty trap\" John C. Mutter describes: certain demographics expressed distinct, urgent survival needs. Our data collection method won an award.",
        ],
      },
    ],
    image: "/images/projects/covid19.webp",
    figure: {
      width: 2600,
      height: 1267,
      label: "Figure 1.",
      caption:
        "The project website.",
      alt: "Homepage of COVID-19: Our Memory, with links to a news timeline and the project GitHub.",
    },
    thumb: "/images/projects/thumbs/covid19.webp",
    images: [
      {
        src: "/images/projects/covid_all_online_petitions.gif",
        width: 800,
        height: 600,
        label: "Figure 2.",
        caption:
          "Most frequent words in online petitions during the early months of the outbreak, by period (animated). Recurring words include 국민 (the public), 중국 (China), 마스크 (mask), and 정부 (government).",
        alt: "Animated Korean word cloud that changes by date range.",
      },
    ],
    links: [
      {
        label: "Website",
        url: "http://hike.cau.ac.kr/covid-19-our-memory/index-en.html",
      },
    ],
  },
  {
    id: 7,
    title: "Online Petition Analysis of South Korea",
    year: 2020,
    question:
      "Do national petitions vent frustration, or map structural social conflict?",
    outcomes: ["Published in PLOS ONE, 2024"],
    status: "Completed",
    areas: ["society"],
    summary:
      "Three years of national petitions read through Giddens' structuration theory, using NLP to find where social reality moves faster than the law.",
    sections: [
      {
        heading: "The question",
        paragraphs: [
          "Do online petitions only vent temporary frustration, or do they reflect deep structural divides in society? I wanted to quantify public grievance, and this project started my move from sociology to computational social science.",
        ],
      },
      {
        heading: "Theory and data",
        paragraphs: [
          "I built a dataset of three years of online petitions (2017–2020) from the South Korean presidential website. Drawing on Anthony Giddens' structuration theory, I hypothesized that the content of these petitions would mirror social structures and issues such as cultural lag, where social reality moves faster than institutional law.",
        ],
      },
      {
        heading: "What the petitions were about",
        paragraphs: [
          "I used natural language processing (NLP) to map the conflicts the petitions raised. They responded to specific systemic failures, predominantly digital sex crimes, patriarchy, and political polarization (Figure 1). Comparing them with petitions on the White House platform, We the People, revealed cultural differences.",
        ],
      },
      {
        heading: "From student project to publication",
        paragraphs: [
          "This began as a student project with messy, unstructured scraped data, and I refined the method over several years. I presented a poster on 19 February 2021 at the International Postgraduate and Academic Conference, a joint meeting of Chung-Ang University, Ritsumeikan University, and National Taipei University, hosted by Chung-Ang University. The work was published in PLOS ONE in 2024.",
        ],
      },
    ],
    image: "/images/projects/petitions_wordcloud.webp",
    figure: {
      width: 1600,
      height: 900,
      label: "Figure 1.",
      caption:
        "Most frequent words in petitions filed under Human Rights/Gender Equality. The largest are 피해자 (victim), 여성 (women), 사건 (incident), 처벌 (punishment), and 성 (sex, gender).",
      alt: "Korean word cloud of petitions in the Human Rights/Gender Equality category.",
    },
    thumb: "/images/projects/thumbs/petitions_wordcloud.webp",
    links: [
      {
        label: "Slides (English)",
        url: "https://docs.google.com/presentation/d/1KmKsndiEqIGVuV73TBdGs2_e9RDkGUIh/edit?usp=sharing&ouid=107424392698532184399&rtpof=true&sd=true",
      },
    ],
  },
  {
    id: 8,
    title: "Recommender Systems for Human Decision-Making",
    year: 2021,
    question:
      "What does a recommender gain at each step from popularity ranking to a latent-variable model?",
    context: "CAU Data Science Lab",
    status: "Completed",
    areas: ["decisions"],
    /* A study project, and described as one. It used to claim it evaluated
       whether recommenders "improve the choice rather than the click", which is
       a research finding this work does not have. The notebooks are the
       artefact. */
    summary:
      "Eleven topics in recommender systems, worked in order: non-personalized ranking, genre and group baselines, matrix factorization, then autoencoders. Each step is paired with a review of the paper it comes from.",
    sections: [
      {
        heading: "How it was set up",
        paragraphs: [
          "This was an internship at the CAU Data Science Lab, run as a study sequence alongside a reading group following CSCI 5123. I built each family of recommender in order, so that every step had to show what it added over the one before. The implementations are Jupyter notebooks on the MovieLens 1M dataset, and the reviews are written up with figures.",
        ],
      },
      {
        heading: "What I built, in order",
        points: [
          { lead: "Non-personalized recommendation,", text: "the popularity baseline everything else has to beat." },
          { lead: "Genre-based recommendation,", text: "then popular/genre/group variants. This is where personalization first appears, without any latent structure." },
          { lead: "Matrix factorization,", text: "with latent factors learned from the interaction matrix." },
          { lead: "Autoencoders,", text: "then variational autoencoders for collaborative filtering." },
          { lead: "Mixture of experts,", text: "and Gumbel-Softmax for sampling a discrete choice while keeping gradients." },
        ],
      },
      {
        heading: "Papers I reviewed",
        points: [
          { text: "Categorical Reparameterization with Gumbel-Softmax" },
          { text: "Variational Autoencoders for Collaborative Filtering" },
          { text: "Embarrassingly Shallow Autoencoders for Sparse Data" },
          { text: "Learning an Adaptive Meta-Model Generator for Incrementally Updating Recommender Systems" },
          { text: "Transformers4Rec" },
          { text: "Time to CARE, a collaborative engine for practical disease prediction and the one closest to a high-stakes decision" },
        ],
      },
      {
        heading: "Where it led",
        paragraphs: [
          "This is coursework-scale work. It is also where my sociological interest in how systems shape a person's choice became something I could implement.",
        ],
      },
    ],
    technologies: ["Python", "PyTorch", "Jupyter"],
    links: [
      { label: "GitHub", url: "https://github.com/kyoonkm/2021-RecSys" },
      {
        label: "Reading group",
        url: "https://github.com/CAU-Data-Science-Lab/2021S-RecSys-Study",
      },
    ],
  },
];

export const PROJECTS_BY_YEAR = [...PROJECTS].sort((a, b) => b.year - a.year);

export function projectById(id: number): Project | undefined {
  return PROJECTS.find((p) => p.id === id);
}
