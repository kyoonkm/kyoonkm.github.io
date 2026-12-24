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
  paragraphs: string[];
  points?: { lead: string; text: string }[];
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
  fullDescription?: string;
  /** Structured body. Replaces `fullDescription` when set. */
  sections?: ProjectSection[];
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
  images?: string[];
  technologies?: string[];
  links?: ProjectLink[];
}

export const PROJECTS: Project[] = [
  {
    id: 9,
    title: "HALLMARK: How to Diagnose LLM Citation Verifiers and When to Deploy Them",
    year: 2026,
    question:
      "Which citation verifier should a venue trust, and under whose definition of a hallucination?",
    context: "ELLIS Institute Tübingen & Max Planck Institute",
    outcomes: ["To be submitted to TMLR"],
    status: "In progress",
    areas: ["ai"],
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
      "A multi-agent framework where an AI agent advocates for each occupant and negotiates the cabin environment, bridging the gap between rigid automation and human fluidity.",
    fullDescription:
      'Autonomous vehicles handle the road, but not the room. When one passenger wants to sleep (dim lights, silence) while another works (bright lights, conference call), how should systems resolve passenger needs and preference?\n\n' +
      '- Multi-Agent Negotiation Framework\n' +
      'I architected a system where each occupant is represented by an AI agent that advocates for their preferences. Using Large Language Models (LLMs), these agents negotiate optimal cabin configurations through natural language reasoning, for example: "Lower volume to 15% for sleeping Passenger A, maintain ambient lighting for reading Passenger B"\n\n' +
      '- Three-Axis Design Space:\n' +
      '• User Action: Occupant behaviors (sleeping, reading, working)\n' +
      '• System Reaction: Vehicle responses (adjust seat, modify climate)\n' +
      '• Reasoning: AI-generated contextual justifications\n\n' +
      '- Validation Strategy\n' +
      'I conducted two-step validation: (1) simulation experiments that tested decision-making in realistic scenarios, and (2) human alignment surveys where participants judge whether the agents’ reasoning aligned with human expectations. The results indicated that the agents proposed reasonable solutions through consensus, with 96% of scenarios accepted by the participants.\n\n' +
      '- Validated Rationale Analysis\n' +
      'I developed an NLP pipeline to analyze rationale that users agreed on. I parsed responses into context, setting, and rationale, extracted normalized verb-object phrases from rationales, and clustered them semantically using sentence embeddings and BERTopic. By weighting frequent phrases and filtering generic preference language, I identified the underlying contextual factors (Figure 2).\n\n' +
      '- Contextual Inquiry (Field Test)\n' +
      'For real-world, field-test oriented application, I trained a compact in-car decision model in three stages. First, I performed supervised fine-tuning on scenarios that participants accepted (“Yes”) to teach the model to generate structured cabin settings with clear rationales. Next, I applied a Chain-of-Hindsight–style revision step using disagreed (“No”) feedback to learn targeted corrections, and finally used KTO preference alignment on balanced Yes/No labels to shift the model toward outputs that match human acceptability. To evaluate performance, I conducted a field test with interaction design experts at Porsche.\n\n' +
      'Where this work has gone\n\n' +
      '• Sim-DSE: Mediating Multi-User Automations in Cars through Simulation-Augmented Decision Space Exploration — AutomotiveUI \'26 Adjunct (Works in Progress), co-first authored with Jan Henry Belz, on the simulation-plus-survey mapping of the decision space into design guidelines.\n' +
      '• Whose Preferences Survive When LLM Agents Negotiate a Shared Space? — a sole-authored paper in preparation for ACL 2027, on whose preferences survive when the agents negotiate over a shared cabin.' ,
    image: "/images/projects/reasoning_cluster.webp",
    thumb: "/images/projects/thumbs/reasoning_cluster.webp",
    images: [
      "/images/projects/porsche_question.webp",
      "/images/projects/porsche_consensus.webp",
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
      "Preferential Bayesian Optimization learns a latent utility function from pairwise human judgements. I tested what happens to it when the human is not rational.",
    fullDescription:
      'Optimizing with Subjective Preference\n\n' +
      'Industrial machinery often requires tuning lots of parameters. Expert operators rely on intuition and "feel," which are difficult to quantify and require time and resources. Standard optimization algorithms fail here because there is no clear mathematical objective function to maximize.\n\n' +
      'The Approach: Preferential Bayesian Optimization (PBO)\n\n' +
      'At the Bosch Center for Artificial Intelligence (BCAI), I utilized PBO to bridge this gap. The algorithm aims to present two machine settings and simply asks: Which feels better? This pairwise feedback loop allows the AI to construct a latent utility function of the human\'s preferences, iteratively converging on the optimal setting.\n\n' +
      'The Human Bias\n\n' +
      'Most PBO research assumes the human is rational. I challenged this assumption. I designed experiments to test algorithmic robustness against cognitive biases.\n\n' +
      '• Simulating Biases: I introduced simulated experiment representing human biases into the feedback loop.\n' +
      '• Finding: My results demonstrated that PBO algorithms degrade significantly when the human feedback is inconsistent. This highlights a critical need for "bias-aware" acquisition functions in Human-AI collaboration.',
    image: "/images/projects/forrester_loop.webp",
    thumb: "/images/projects/thumbs/forrester_loop.webp",
    images: [
      "/images/projects/3_2_bosch_use_case_best.webp",
      "/images/projects/3_6d_ackley_regret_bias.webp",
      "/images/projects/3_ackley_bias.webp",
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
      "A Kalman filter models student engagement as an evolving trajectory rather than a fixed point, identifying at-risk students weeks before they drop out.",
    fullDescription:
      'The Problem: STEM Retention\n\n' +
      'High dropout rates in STEM fields are a persistent issue.\n\n' +
      'Methodology: Psychometrics + State Estimation\n\n' +
      'As a Research Assistant at the University of Tübingen Methods Center, I developed a prediction model supported by the Ministry of Education of Baden-Württemberg.\n\n' +
      '• Kalman Filter: I applied multivariate time-series analysis (specifically Kalman Filters) to model student engagement as an evolving trajectory rather than a fixed point.\n' +
      '• Latent Variable Integration: The model incorporated psychometric data, latent characteristics such as ability, motivation, and stress levels derived from longitudinal questionnaires.\n\n' +
      'Impact\n\n' +
      'The system functions as an early warning, identifying at-risk students weeks before they drop out. This enables educators to deploy timely, personalized interventions.',
    image: "/images/projects/lyra_analysis.webp",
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
      "An automated labeling pipeline that replaced the Data Science team's manual review tagging, wrapped in a tool stakeholders could run themselves.",
    fullDescription:
      'The Operational Bottleneck\n\n' +
      'KakaoStyle, a leading South Korean e-commerce platform, launched a new feature allowing users to filter reviews by specific clothing attributes like "Fit" and "Length." However, training the underlying model required thousands of labeled reviews. The Data Science team was bogged down by manual data labeling, creating an inefficiency in the product development lifecycle.\n\n' +
      'The Automated Solution\n\n' +
      'I identified this workflow gap and engineered an automated labeling pipeline to replace the manual process. I fine-tuned a BERT model on internal review datasets, training it to classify both general sentiment (Positive/Neutral/Negative) and domain-specific attributes (e.g., "True to size").\n\n' +
      'Deployment & Tooling\n\n' +
      'To make this accessible, I wrapped the model in a web interface using Streamlit. This allowed stakeholders to simply upload a raw CSV and receive a fully labeled dataset. The tool transformed the workflow from manual tagging to rapid verification.',
    image: "/images/projects/labeling.webp",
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
      "Scraping and mapping alternative datasets exposed a capital-centric bias in South Korea's healthcare capacity, and traced infection clusters to their media coverage.",
    fullDescription:
      'The "Data Gap" in Public Health\n\n' +
      'During the height of the pandemic, public attention was focused on infection rates, but the underlying infrastructure remained opaque. My team discovered that limited public APIs prevented critical analysis of healthcare capacity. We initiated a project to scrape and analyze alternative datasets to audit the government\'s response.\n\n' +
      'Revealing Regional Inequality\n\n' +
      'Our analysis exposed a severe capital-centric bias in South Korea\'s healthcare system. By mapping the ratio of screening facilities and hospital beds to local populations, we demonstrated that resources were disproportionately concentrated in Seoul. We visualized these findings using interactive maps, proving that the lack of distribution guidelines was reinforcing existing inequalities.\n\n' +
      'Combatting Misinformation\n\n' +
      'Beyond infrastructure, we addressed the "infodemic." I developed a visualization of policy changes and an interactive map tracing mass infection clusters to their media coverage. These tools provided the public with a clear, fact-based timeline of the crisis.\n\n' +
      'Policy Impact\n\n' +
      'This work went beyond academic analysis. I presented our policy recommendations at International Open Data Day 2021, supported by the Open Knowledge Foundation and the Ministry of the Interior and Safety. Recognizing its value as a digital record of the crisis, the project was officially donated to the National Public Library of Korea, becoming its first non-governmental digital archive entry.',
    image: "/images/projects/covid_screening.webp",
    thumb: "/images/projects/thumbs/covid_screening.webp",
    images: [
      "/images/projects/covid_hospital.webp",
      "/images/projects/covid_regulation.webp",
      "/images/projects/covid_newslink.webp",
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
      "Does disaster inequality exist, and can we capture what people mobilise for?",
    outcomes: ["Donated to the National Public Library of Korea"],
    status: "Completed",
    areas: ["society"],
    summary:
      "Text mining, correlation analysis and news archiving on early-pandemic public discourse, to find which demographics expressed distress and how.",
    fullDescription:
      'The Sociology of Disaster\n\n' +
      'Disasters are not great levelers; they often exacerbate existing divides. Motivated by the sociological concept of "disaster inequality," my team sought to capture the real-time mobilizing needs of the South Korean public during the early onset of COVID-19.\n\n' +
      'Methodology: Statistical correlation analysis, Text mining (Image 1), and News media archiving\n\n' +
      'We participated in a national hackathon, building a pipeline to analyze public discourse. By collecting petition data, using text mining analysis (e.g., word cloud - Image 1), conducting statistical correlation analysis, and archiving news media, we identified which demographics expressed their distress and how.\n\n' +
      'Outcome\n\n' +
      'The analysis provided quantitative evidence of the "poverty trap" John C. Mutter describes, showing how certain demographics expressed distinct, urgent survival needs. Our data collection methodology was recognized with an award for its ability to capture the dynamic.',
    image: "/images/projects/covid19.webp",
    thumb: "/images/projects/thumbs/covid19.webp",
    images: ["/images/projects/covid_all_online_petitions.gif"],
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
      "Three years of national petitions read through Giddens' structuration theory, using NLP to map where social reality moves faster than institutional law.",
    fullDescription:
      'Research Question\n\n' +
      'Do online petitions merely serve as a vent for temporary frustration, or do they reflect deep-seated structural societal fractures? This project initiated my transition from sociology to computational social science, driven by the desire to quantify public grievance.\n\n' +
      'Theoretical Framework & Methodology\n\n' +
      'I curated a dataset of online petitions from the South Korean presidential website spanning three years (2017–2020). Grounded in Anthony Giddens\' Structuration Theory, I hypothesized that the semantic content of these petitions would mirror social structures and issues such as cultural lags: areas where social reality moves faster than institutional law.\n\n' +
      'Key Insights\n\n' +
      'Using Natural Language Processing (NLP), I mapped the landscape of Korean social conflict. The results revealed that digital petitions were not random noise but structured responses to specific systemic failures: predominantly digital sex crimes, patriarchy, and political polarization. Comparing the petition contents with those of the White House E-petition, We the People, revealed cultural differences.\n\n' +
      'Academic Evolution\n\n' +
      'What began as a student research project involving messy, unstructured data scraping evolved into an academic contribution. I refined the methodology over several years, leading to a poster at the 2021 International Postgraduate and Academic Conference — a joint postgraduate meeting of Chung-Ang University, Ritsumeikan University and National Taipei University — hosted by Chung-Ang University on 19 February 2021, and eventual publication in the journal PLOS ONE in 2024.',
    image: "/images/projects/petitions.webp",
    thumb: "/images/projects/thumbs/petitions.webp",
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
      "What does a recommender actually gain at each step from popularity ranking to a latent-variable model?",
    context: "CAU Data Science Lab",
    status: "Completed",
    areas: ["decisions"],
    /* A study project, and described as one. It used to claim it evaluated
       whether recommenders "improve the choice rather than the click", which is
       a research finding this work does not have. The notebooks are the
       artefact. */
    summary:
      "Eleven topics in recommender systems, worked in order: non-personalised ranking, genre and group baselines, matrix factorisation, then autoencoders. Each step paired with a review of the paper it comes from.",
    fullDescription:
      'The shape of it\n\n' +
      'An internship at the CAU Data Science Lab, run as a study sequence alongside a reading group following CSCI 5123. The point was to build each family of recommender in order rather than jump to the strongest one, so that every step had to justify what it added over the step before. Implementations are Jupyter notebooks on the MovieLens 1M dataset; the reviews are written up with figures.\n\n' +
      'Built, in order\n\n' +
      '• Non-personalised recommendation — the popularity baseline everything else has to beat.\n' +
      '• Genre-based recommendation, then popular/genre/group variants, which is where personalisation first appears without any latent structure.\n' +
      '• Matrix factorisation — latent factors learned from the interaction matrix.\n' +
      '• Autoencoders, then variational autoencoders for collaborative filtering.\n' +
      '• Mixture of experts, and Gumbel-Softmax for sampling a discrete choice while keeping gradients.\n\n' +
      'Papers reviewed\n\n' +
      'Categorical Reparameterization with Gumbel-Softmax; Variational Autoencoders for Collaborative Filtering; Embarrassingly Shallow Autoencoders for Sparse Data; Learning an Adaptive Meta-Model Generator for Incrementally Updating Recommender Systems; Transformers4Rec; and Time to CARE, a collaborative engine for practical disease prediction — the one that carries the thread into a decision that matters.\n\n' +
      'This is coursework-scale work and it is listed as such. It is the point where the interest in how systems shape a person\'s choice stopped being sociological and started being something I could implement.',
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
