export type Pub = {
  year: string;
  title: string;
  venue: string;
  authors: string;
  url?: string;
};

const peerReviewed: Pub[] = [
  {
    year: "2025",
    title:
      "Carbon-aware machine learning for energy-efficient quantum data centers: Joint optimization of workload scheduling and cooling",
    url: "https://doi.org/10.15377/2410-3624.2025.12.5",
    venue: "The Global Environmental Engineers, vol. 12, pp. 61–81",
    authors: "S. Heidary, S. A. Dehghanian, R. S. Aslani, R. Zahedi",
  },
  {
    year: "2025",
    title:
      "Deep Learning for Solar Power Forecasting: A Robust Stacked LSTM Algorithm for Operational Applications",
    url: "https://doi.org/10.55214/2576-8484.v9i10.10722",
    venue: "Edelweiss Applied Science and Technology, vol. 9, no. 10, pp. 1591–1600",
    authors:
      "S. A. Dehghanian, S. Heidary, D. Shams, A. Mastali Pour, R. Zahedi",
  },
  {
    year: "2026",
    title:
      "Machine Learning–Driven Global Forecasting of Electricity Generation and Consumption (1985–2035)",
    url: "https://www.zealpress.com/index.php/jsesst/article/view/805",
    venue: "Journal of Smart Energy Systems and Sustainable Technologies, vol. 2, pp. 22–34",
    authors:
      "S. Heidary, S. A. Dehghanian, M. J. Tab, D. Shams, M. Mollaei, R. Zahedi, O. Zarei",
  },
];

const conference: Pub[] = [
  {
    year: "2026",
    title:
      "Mo1995: Identification of Genetic Difference and Pathophysiologic Pathways in Cirrhotic and Non-Cirrhotic Related Hepatocellular Carcinoma",
    venue: "Gastroenterology, vol. 170, no. 6, p. S-1590",
    authors:
      "S. R. Salarikia, M. Kashkooli, A. R. Dehghanian, M. A. M. Raeisi, H. Darabi, B. Mirminachi, B. Behrouzi",
  },
  {
    year: "2026",
    title:
      "Su1209: Identification of Demographic-Specific Biomarkers and Pathways in Gastric Cancer Using Mixed Bioinformatics and AI Approaches",
    venue: "Gastrointestinal Endoscopy, vol. 103, no. 5, pp. S-2572–S-2573",
    authors:
      "S. R. Salarikia, A. R. Dehghanian, M. Kashkooli, M. A. M. Raeisi, H. Darabi, B. Behrouzi, B. Mirminachi",
  },
  {
    year: "2025",
    title:
      "AI-Driven Optimization of a Hybrid CAES System for Cogeneration of Power, Heat, and Water for Environmental Responsibility",
    venue: "4th International Conference on Quaternary Sciences, Ferdowsi University of Mashhad",
    authors: "P. Sahraee, S. Heidary, S. A. Dehghanian, R. Zahedi",
  },
];

const underReview: Pub[] = [
  {
    year: "2025",
    title:
      "Genome–Network Integration for Gastric Cancer: Multi-Omics Data Analysis and Prognostic Modeling",
    venue: "Frontiers in Genetics (submitted)",
    authors: "S. A. Dehghanian, S. R. Salarikia, M. Kashkooli",
  },
  {
    year: "2025",
    title:
      "Fine-Tuning GPT-3.5 for Structured Question Answering on Unstructured Telegram Financial Data",
    venue: "IEEE Transactions on Neural Networks and Learning Systems (submitted)",
    authors: "S. A. Dehghanian, M. A. Zare Chahooki",
  },
  {
    year: "2025",
    title: "Machine Learning for Quantum Chip Thermal Management",
    venue: "Quantum Information Processing (submitted)",
    authors: "S. A. Dehghanian",
  },
  {
    year: "2025",
    title:
      "Green Quantum Data Centers: Energy-Efficient Quantum Computing via AI-Based Resource Allocation",
    venue: "Applied Energy (submitted)",
    authors: "S. A. Dehghanian",
  },
];

const preprints: Pub[] = [
  {
    year: "2026",
    title: "Solving the Protein Folding Problem Using Bloch Sphere Encoding",
    venue: "arXiv preprint",
    authors: "S. A. Dehghanian, A. Sadehgi",
  },
  {
    year: "2026",
    title:
      "Solving the Hamiltonian Ground State Problem Using Bloch Sphere Encoding",
    venue: "arXiv preprint",
    authors: "S. A. Dehghanian, A. Sadehgi",
  },
  {
    year: "2026",
    title: "Solving the Knapsack Problem Using Bloch Sphere Encoding",
    venue: "arXiv preprint",
    authors: "S. A. Dehghanian, A. Sadehgi",
  },
];

export const publications = [
  { label: "Peer-reviewed", items: peerReviewed },
  { label: "Conference", items: conference },
  { label: "Preprints", items: preprints },
  { label: "Under review", items: underReview },
];
