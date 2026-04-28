export const roadmapData = [
  {
    id: 1,
    title: "Phase 1: Foundations",
    duration: "Months 1-6",
    color: "from-blue-600 to-cyan-500",
    description: "Build the foundational bedrock of both financial accounting, software engineering, and core mathematics with a disciplined twice-weekly math focus.",
    months: Array.from({ length: 6 }, (_, mIdx) => ({
      id: mIdx + 1,
      title: `Month ${mIdx + 1}: ${["Accounting & Calculus", "Linear Algebra & SQL", "Excel & Data Modeling", "Power BI & Viz", "Financial Analysis", "Phase 1 Project"][mIdx]}`,
      weeks: Array.from({ length: 4 }, (_, wIdx) => ({
        id: (mIdx * 4) + wIdx + 1,
        title: `Week ${wIdx + 1}: Foundations`,
        days: [
          { id: (mIdx * 28) + (wIdx * 7) + 1, task: "Finance Book: Financial Statements (Ittelson) | Article: Statement Connection (Investopedia)" },
          { id: (mIdx * 28) + (wIdx * 7) + 2, task: "Math Focus: Calculus: Early Transcendentals (James Stewart) - Selected Chapters | Article: Limits & Derivatives" },
          { id: (mIdx * 28) + (wIdx * 7) + 3, task: "Engineering Book: Python Crash Course (Matthes) | Article: Quant Environments" },
          { id: (mIdx * 28) + (wIdx * 7) + 4, task: "Math Focus: Introduction to Linear Algebra (Gilbert Strang) - Selected Chapters | Article: Matrix Operations" },
          { id: (mIdx * 28) + (wIdx * 7) + 5, task: "Mix Book: Python for Finance (Hilpisch) | Article: Financial Ratios" },
          { id: (mIdx * 28) + (wIdx * 7) + 6, task: "Course: CS50x (edX) | Article: Memory Management" },
          { id: (mIdx * 28) + (wIdx * 7) + 7, task: "Weekly Lab: Mathematical & Code Integration | Weekly Review" }
        ]
      }))
    }))
  },
  {
    id: 2,
    title: "Phase 2: Core Skills",
    duration: "Months 7-14",
    color: "from-emerald-600 to-teal-500",
    months: Array.from({ length: 8 }, (_, mIdx) => ({
      id: mIdx + 7,
      title: `Month ${mIdx + 7}: Professional Core`,
      weeks: Array.from({ length: 4 }, (_, wIdx) => ({
        id: ((mIdx + 6) * 4) + wIdx + 1,
        title: `Week ${wIdx + 1}: Core Skills`,
        days: [
          { id: ((mIdx + 6) * 28) + (wIdx * 7) + 1, task: "Finance Book: Investment Banking (Rosenbaum) | Article: WACC Deep Dive" },
          { id: ((mIdx + 6) * 28) + (wIdx * 7) + 2, task: "Math Focus: Multivariable Calculus (James Stewart) - Optimization | Article: Lagrange Multipliers" },
          { id: ((mIdx + 6) * 28) + (wIdx * 7) + 3, task: "Engineering Book: Hands-On Machine Learning (Geron) | Article: ML in Fin" },
          { id: ((mIdx + 6) * 28) + (wIdx * 7) + 4, task: "Math Focus: Probability and Statistics (Jay Devore) - Inference | Article: Hypothesis Testing" },
          { id: ((mIdx + 6) * 28) + (wIdx * 7) + 5, task: "Mix Book: Machine Learning for Risk (O'Reilly) | Article: Risk Metrics" },
          { id: ((mIdx + 6) * 28) + (wIdx * 7) + 6, task: "Course: AWS Certified Architect | Article: Cloud Infrastructure" },
          { id: ((mIdx + 6) * 28) + (wIdx * 7) + 7, task: "Weekly Lab: Statistical Model Deployment | Weekly Review" }
        ]
      }))
    }))
  },
  {
    id: 3,
    title: "Phase 3: Advanced Systems",
    duration: "Months 15-24",
    color: "from-amber-600 to-orange-500",
    months: Array.from({ length: 10 }, (_, mIdx) => ({
      id: mIdx + 15,
      title: `Month ${mIdx + 15}: Advanced FinEng`,
      weeks: Array.from({ length: 4 }, (_, wIdx) => ({
        id: ((mIdx + 14) * 4) + wIdx + 1,
        title: `Week ${wIdx + 1}: Advanced Track`,
        days: [
          { id: ((mIdx + 14) * 28) + (wIdx * 7) + 1, task: "Finance Book: Options, Futures, and Derivatives (Hull) | Article: Greeks Trading" },
          { id: ((mIdx + 14) * 28) + (wIdx * 7) + 2, task: "Math Focus: A First Course in Stochastic Processes (Karlin) | Article: Wiener Processes" },
          { id: ((mIdx + 14) * 28) + (wIdx * 7) + 3, task: "Engineering Book: Designing Data-Intensive Apps | Article: Distributed Systems" },
          { id: ((mIdx + 14) * 28) + (wIdx * 7) + 4, task: "Math Focus: Stochastic Calculus for Finance (Shreve) | Article: Ito's Lemma" },
          { id: ((mIdx + 14) * 28) + (wIdx * 7) + 5, task: "Mix Book: Algorithmic Trading (Chan) | Article: Backtesting Pitfalls" },
          { id: ((mIdx + 14) * 28) + (wIdx * 7) + 6, task: "Course: Docker & Kubernetes Mastery | Article: Containerization" },
          { id: ((mIdx + 14) * 28) + (wIdx * 7) + 7, task: "Weekly Lab: Stochastic Modeling Pipeline | Weekly Review" }
        ]
      }))
    }))
  },
  {
    id: 4,
    title: "Phase 4: Professional Mastery",
    duration: "Months 25-34",
    color: "from-purple-600 to-indigo-500",
    months: Array.from({ length: 10 }, (_, mIdx) => ({
      id: mIdx + 25,
      title: `Month ${mIdx + 25}: Expert Systems`,
      weeks: Array.from({ length: 4 }, (_, wIdx) => ({
        id: ((mIdx + 24) * 4) + wIdx + 1,
        title: `Week ${wIdx + 1}: Expert Track`,
        days: [
          { id: ((mIdx + 24) * 28) + (wIdx * 7) + 1, task: "Finance Book: Fixed Income Securities (Veronesi) | Article: Yield Curve" },
          { id: ((mIdx + 24) * 28) + (wIdx * 7) + 2, task: "Math Focus: Partial Differential Equations (Farlow) | Article: Heat Equation" },
          { id: ((mIdx + 24) * 28) + (wIdx * 7) + 3, task: "Engineering Book: Clean Architecture (Martin) | Article: Microservices" },
          { id: ((mIdx + 24) * 28) + (wIdx * 7) + 4, task: "Math Focus: Numerical Methods for FinEng | Article: Finite Difference Methods" },
          { id: ((mIdx + 24) * 28) + (wIdx * 7) + 5, task: "Mix Book: Advances in ML (Prado) | Article: Metalabeling" },
          { id: ((mIdx + 24) * 28) + (wIdx * 7) + 6, task: "Course: High Frequency Go/Rust | Article: Low Latency" },
          { id: ((mIdx + 24) * 28) + (wIdx * 7) + 7, task: "Weekly Lab: Production PDE Solver | Weekly Review" }
        ]
      }))
    }))
  },
  {
    id: 5,
    title: "Phase 5: Global Leadership",
    duration: "Months 35-42",
    color: "from-rose-600 to-pink-500",
    months: Array.from({ length: 8 }, (_, mIdx) => ({
      id: mIdx + 35,
      title: `Month ${mIdx + 35}: Strategic Capstone`,
      weeks: Array.from({ length: 4 }, (_, wIdx) => ({
        id: ((mIdx + 34) * 4) + wIdx + 1,
        title: `Week ${wIdx + 1}: Final Research`,
        days: [
          { id: ((mIdx + 34) * 28) + (wIdx * 7) + 1, task: "Finance Book: Principles of Corp Finance | Article: Corp Strategy" },
          { id: ((mIdx + 34) * 28) + (wIdx * 7) + 2, task: "Math Focus: Game Theory & Strategic Behavior | Article: Nash Equilibrium" },
          { id: ((mIdx + 34) * 28) + (wIdx * 7) + 3, task: "Engineering Book: System Design (Xu) | Article: Scalability" },
          { id: ((mIdx + 34) * 28) + (wIdx * 7) + 4, task: "Math Focus: Convex Optimization (Boyd) | Article: Dual Problems" },
          { id: ((mIdx + 34) * 28) + (wIdx * 7) + 5, task: "Mix Book: The Man Who Solved the Market | Article: Renaissance" },
          { id: ((mIdx + 34) * 28) + (wIdx * 7) + 6, task: "Course: Executive Leadership | Article: Engineering Mgmt" },
          { id: ((mIdx + 34) * 28) + (wIdx * 7) + 7, task: "Weekly Lab: Thesis Completion | Weekly Review" }
        ]
      }))
    }))
  },
  {
    id: 6,
    title: "Phase 6: CFA Mastery",
    duration: "Months 43-54",
    color: "from-slate-700 to-slate-900",
    months: Array.from({ length: 12 }, (_, mIdx) => ({
      id: mIdx + 43,
      title: `Month ${mIdx + 43}: CFA Mastery`,
      weeks: Array.from({ length: 4 }, (_, wIdx) => ({
        id: ((mIdx + 42) * 4) + wIdx + 1,
        title: `Week ${wIdx + 1}: CFA Prep`,
        days: [
          { id: ((mIdx + 42) * 28) + (wIdx * 7) + 1, task: "Finance Book: CFA Curriculum | Article: Ethics" },
          { id: ((mIdx + 42) * 28) + (wIdx * 7) + 2, task: "Math Focus: CFA Quantitative Methods | Article: Time Value of Money" },
          { id: ((mIdx + 42) * 28) + (wIdx * 7) + 3, task: "Engineering Book: Software Patterns | Article: Resilience" },
          { id: ((mIdx + 42) * 28) + (wIdx * 7) + 4, task: "Math Focus: Advanced Portfolio Math | Article: Efficient Frontier" },
          { id: ((mIdx + 42) * 28) + (wIdx * 7) + 5, task: "Mix Book: Quant Investment Analysis | Article: Hypothesis" },
          { id: ((mIdx + 42) * 28) + (wIdx * 7) + 6, task: "Course: Mark Meldrum Prep | Article: Returns" },
          { id: ((mIdx + 42) * 28) + (wIdx * 7) + 7, task: "Weekly Lab: Mock Exam | Weekly Review" }
        ]
      }))
    }))
  }
];

export const resourceLibrary = {
  articleSources: [
    { name: "Investopedia", url: "https://www.investopedia.com", focus: "Financial definitions and market mechanics." },
    { name: "Towards Data Science", url: "https://towardsdatascience.com", focus: "Python, ML, and Data Engineering." },
    { name: "CFI", url: "https://corporatefinanceinstitute.com", focus: "Modeling and valuation." },
    { name: "Microsoft Learn", url: "https://learn.microsoft.com", focus: "Power BI and DAX." },
    { name: "SSRN", url: "https://www.ssrn.com", focus: "Academic papers in Quantitative Finance." },
    { name: "ArXiv", url: "https://arxiv.org", focus: "Pre-prints on computational finance." },
    { name: "Real Python", url: "https://realpython.com", focus: "Advanced Python patterns." },
    { name: "GeeksforGeeks", url: "https://www.geeksforgeeks.org", focus: "Algorithms and Data Structures." }
  ],
  phases: [
    {
      phaseId: 1,
      title: "Phase 1: Foundations",
      months: [
        {
          monthId: 1,
          resources: [
            { title: "Calculus: Early Transcendentals (James Stewart)", type: "Book", focus: "Derivatives, Integrals, and Vector Calculus" },
            { title: "Introduction to Linear Algebra (Gilbert Strang)", type: "Book", focus: "Matrices, Eigenvalues, and Linear Transformations" },
            { title: "Financial Statements: A Step-by-Step Guide (Thomas Ittelson)", type: "Book" },
            { title: "Python Crash Course (Eric Matthes)", type: "Book" }
          ]
        }
      ]
    },
    {
      phaseId: 2,
      title: "Phase 2: Core Skills",
      months: [
        {
          monthId: 7,
          resources: [
            { title: "Probability and Statistics for Engineering (Jay Devore)", type: "Book", focus: "Inference, Regression, and ANOVA" },
            { title: "Investment Banking: Valuation, LBOs, M&A (Rosenbaum)", type: "Book" }
          ]
        }
      ]
    },
    {
      phaseId: 3,
      title: "Phase 3: Advanced Systems",
      months: [
        {
          monthId: 15,
          resources: [
            { title: "A First Course in Stochastic Processes (Samuel Karlin)", type: "Book", focus: "Markov Chains, Poisson Processes" },
            { title: "Stochastic Calculus for Finance (Steven Shreve)", type: "Book", focus: "Ito Calculus, Black-Scholes" }
          ]
        }
      ]
    },
    {
      phaseId: 4,
      title: "Phase 4: Professional Mastery",
      months: [
        {
          monthId: 25,
          resources: [
            { title: "Partial Differential Equations (Stanley Farlow)", type: "Book", focus: "Diffusion, Wave, and Laplace Equations" }
          ]
        }
      ]
    }
  ]
};
