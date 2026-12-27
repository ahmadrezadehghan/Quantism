export type Project = {
  id: string;
  title: string;
  category: string;
  period: string;
  summary: string;
  accomplishment: string;
  tools: string[];
  points: string[];
  related: string;
  link?: { label: string; url: string };
};

export const projects: Project[] = [
  {
    id: "genomics",
    title: "Gastric cancer prognosis",
    accomplishment: "Built a pipeline for survival modeling and evaluated its predictions with five-fold cross-validation.",
    category: "Bioinformatics",
    period: "2024–2026",
    summary: "I combined gene expression, DNA methylation, and clinical records to study survival in gastric cancer.",
    tools: ["R", "Python", "DESeq2"],
    points: [
      "I processed RNA sequencing data from TCGA, compared gene expression with DESeq2 and limma, and used GO and KEGG to identify biological pathways.",
      "I trained random forests, support vector machines, Cox proportional hazards models, and deep neural networks on the combined data.",
      "I evaluated the models using five-fold cross-validation, time-dependent AUC, and Kaplan–Meier survival curves.",
    ],
    related: "Genome–Network Integration for Gastric Cancer, submitted to Frontiers in Genetics in 2025.",
    link: { label: "Related conference abstract · Su1209", url: "https://www.giejournal.org/issue/S0016-5107%2826%29X6001-1?pageStart=114" },
  },
  {
    id: "quantum",
    title: "Bloch sphere encoding",
    accomplishment: "Reduced circuit depth by 40% in Max-Cut experiments using quantum simulations.",
    category: "Quantum computing",
    period: "2023–2026",
    summary: "I explored how to represent data as qubit states, from the angles in a protein to the weights in a graph.",
    tools: ["PennyLane", "Qiskit Aer", "Cirq"],
    points: [
      "Across five projects I mapped values such as asset risks, robot states, vectors, and protein dihedral angles to two angles on the Bloch sphere.",
      "I ran variational algorithms and simulations with PennyLane, Qiskit Aer, Cirq, QuEST, Stim, QuTiP, TensorFlow Quantum, and Qiskit Nature. Applications included protein modeling with OpenMM and robotic control with MuJoCo.",
      "In these experiments, Boolean circuits used 90% fewer gates, Max-Cut circuits were 40% shallower, and reinforcement learning converged two to three times faster.",
    ],
    related: "Three 2026 preprints explore protein folding, Hamiltonian ground states, and the knapsack problem.",
    link: { label: "Related paper on quantum data centers", url: "https://doi.org/10.15377/2410-3624.2025.12.5" },
  },
  {
    id: "intelligence",
    title: "Language model reasoning",
    accomplishment: "Studied planning, memory, and model reliability across six machine learning projects.",
    category: "Machine learning",
    period: "2022–2026",
    summary: "In six projects, I studied how models plan, remember earlier steps, and check answers against evidence.",
    tools: ["LoRA", "Sparse MoE", "Neural ODEs"],
    points: [
      "I explored finite-state planning and compressed graph memory, then studied ways to route requests through sparse mixtures of experts and generate LoRA adapters at inference time.",
      "I investigated latent instrumental variables for causal discovery and the geometry of rewards in preference learning.",
      "I tested approaches to model reliability, including neural ODEs with learnable Lipschitz constants, code generation from formal specifications, hyperbolic graph networks, and energy-based multimodal reasoning.",
    ],
    related: "My master’s thesis applied language models to financial questions asked of unstructured Telegram posts.",
  },
];
