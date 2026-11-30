// Verified portfolio dataset for Anubhav Kumar Rai.
// All external URLs, PR statuses, and certificate fields were verified against
// GitHub API responses and the uploaded Hacktoberfest 2026 certificate PDF.

window.PORTFOLIO_DATA = {
  profile: {
    name: 'Anubhav Kumar Rai',
    username: 'AnubhavRai0843',
    githubUrl: 'https://github.com/AnubhavRai0843',
    avatarUrl: 'https://avatars.githubusercontent.com/u/333223256?v=4',
    avatarFallback: './assets/github-avatar.png',
    email: 'raianubhav30@gmail.com',
    degree: 'Bachelor of Technology (B.Tech) in Computer Science and Engineering',
    institution: 'ADYPU X NST',
    academicYear: 'First Year',
    expectedGraduation: '2030',
    careerGoal: 'Software Developer Intern',
    headline: 'Computer Science Student | Aspiring Software Developer | AI & Data Science Enthusiast',
  },

  skillCategories: [
    {
      title: 'Programming',
      icon: 'code',
      items: [
        {
          name: 'JavaScript',
          level: 'Practicing',
          description:
            'Applied across ten snippet documentation, edge-case, and testing tasks on 30 Seconds of Code (T041–T050) and interactive browser logic in Neuralverse.',
          evidence: [
            { label: 'PR #118 (T050)', url: 'https://github.com/S-AI-Projects/30-seconds-of-code/pull/118' },
            { label: 'PR #108 (T044)', url: 'https://github.com/S-AI-Projects/30-seconds-of-code/pull/108' },
            { label: 'LLM-Project', url: 'https://github.com/AnubhavRai0843/LLM-Project' },
          ],
        },
        {
          name: 'Python',
          level: 'Practicing',
          description:
            'Wrote check.py verification and regression-testing scripts invoking Node.js across the S&AI tasks, and explored Python CLI architecture in MiniGit.',
          evidence: [
            { label: 'PR #91 (T041)', url: 'https://github.com/S-AI-Projects/30-seconds-of-code/pull/91' },
            { label: 'PR #118 (T050)', url: 'https://github.com/S-AI-Projects/30-seconds-of-code/pull/118' },
            { label: 'minigit1 Fork', url: 'https://github.com/AnubhavRai0843/minigit1' },
          ],
        },
      ],
    },
    {
      title: 'Web Development',
      icon: 'layout',
      items: [
        {
          name: 'HTML5 & CSS3',
          level: 'Applied in Projects',
          description:
            'Structured responsive single-page interfaces with custom dark-theme styling in Neuralverse, and documented CSS prefixing and DOM input behavior in S&AI PRs.',
          evidence: [
            { label: 'LLM-Project', url: 'https://github.com/AnubhavRai0843/LLM-Project' },
            { label: 'PR #106 (T042)', url: 'https://github.com/S-AI-Projects/30-seconds-of-code/pull/106' },
            { label: 'PR #110 (T046)', url: 'https://github.com/S-AI-Projects/30-seconds-of-code/pull/110' },
          ],
        },
        {
          name: 'Canvas 2D API',
          level: 'Applied in Projects',
          description:
            'Built interactive 2D/projected visual demonstrations in Neuralverse for semantic word embeddings, attention arcs, and attention weight matrices.',
          evidence: [
            { label: 'LLM-Project', url: 'https://github.com/AnubhavRai0843/LLM-Project' },
          ],
        },
      ],
    },
    {
      title: 'Computer Science & Development',
      icon: 'git',
      items: [
        {
          name: 'Git & GitHub',
          level: 'Practicing',
          description:
            'Practiced forking, task branching, clean branch management, and pull-request workflows across ten tasks; studying Git internals via the MiniGit fork.',
          evidence: [
            { label: 'S-AI-Project Fork', url: 'https://github.com/AnubhavRai0843/S-AI-Project' },
            { label: 'minigit1 Architecture', url: 'https://github.com/AnubhavRai0843/minigit1/blob/main/docs/ARCHITECTURE.md' },
          ],
        },
        {
          name: 'Testing & Technical Documentation',
          level: 'Practicing',
          description:
            'Documented invariants, boundary conditions, failure modes, and O(k) resource behavior alongside automated Node.js/Python verification checks.',
          evidence: [
            { label: 'PR #117 (T049)', url: 'https://github.com/S-AI-Projects/30-seconds-of-code/pull/117' },
            { label: 'PR #116 (T048)', url: 'https://github.com/S-AI-Projects/30-seconds-of-code/pull/116' },
          ],
        },
      ],
    },
    {
      title: 'Areas of Interest',
      icon: 'sparkles',
      items: [
        {
          name: 'Artificial Intelligence & LLMs',
          level: 'Learning',
          description:
            'Exploring foundational concepts behind Large Language Models—tokenization, embeddings, attention heads, and temperature sampling—through visual learning tools.',
          evidence: [
            { label: 'Neuralverse Repo', url: 'https://github.com/AnubhavRai0843/LLM-Project' },
          ],
        },
        {
          name: 'Data Science & Software Development',
          level: 'Learning',
          description:
            'Developing core computer science problem-solving and reproducible engineering habits through first-year coursework and open-source contributions.',
          evidence: [
            { label: 'GitHub Profile', url: 'https://github.com/AnubhavRai0843' },
          ],
        },
      ],
    },
  ],

  contributionsMeta: {
    originalRepoName: '30 Seconds of Code',
    originalRepoUrl: 'https://github.com/S-AI-Projects/30-seconds-of-code',
    forkRepoName: 'AnubhavRai0843/S-AI-Project',
    forkUrl: 'https://github.com/AnubhavRai0843/S-AI-Project',
    statusVerifiedDate: '30 Nov 2026',
  },

  contributions: [
    {
      taskId: 'T041',
      name: 'Store DOM Items',
      prNumber: 91,
      prTitle: 'Make the Store DOM Items example executable',
      url: 'https://github.com/S-AI-Projects/30-seconds-of-code/pull/91',
      status: 'Open',
      category: 'dom',
      description:
        'Improved the Store DOM Items example so that it is executable and its behavior can be demonstrated more clearly.',
      tags: ['JavaScript', 'DOM', 'Executable Example', 'Python check.py'],
    },
    {
      taskId: 'T042',
      name: 'Prefix CSS Property',
      prNumber: 106,
      prTitle: 'Explain the boundary: Prefix CSS Property',
      url: 'https://github.com/S-AI-Projects/30-seconds-of-code/pull/106',
      status: 'Open',
      category: 'dom',
      description:
        'Improved the explanation of CSS property prefixing and clarified boundary behavior using properties such as appearance and webkitAppearance.',
      tags: ['JavaScript', 'CSSOM', 'Boundary Cases', 'Python check.py'],
    },
    {
      taskId: 'T043',
      name: 'Enum',
      prNumber: 107,
      prTitle: 'Compare two methods: Enum',
      url: 'https://github.com/S-AI-Projects/30-seconds-of-code/pull/107',
      status: 'Open',
      category: 'patterns',
      description:
        'Improved the enum example by explaining alternative implementation approaches, intermediate representations, and the use of Object.freeze().',
      tags: ['JavaScript', 'Object.freeze()', 'Design Comparison'],
    },
    {
      taskId: 'T044',
      name: 'Singleton Proxy',
      prNumber: 108,
      prTitle: 'Explain an invariant: Singleton Proxy',
      url: 'https://github.com/S-AI-Projects/30-seconds-of-code/pull/108',
      status: 'Open',
      category: 'patterns',
      description:
        'Improved the explanation of the singleton pattern implemented using a JavaScript Proxy, emphasizing the invariant that a singleton maintains one shared instance.',
      tags: ['JavaScript', 'Proxy', 'Invariants', 'Patterns'],
    },
    {
      taskId: 'T045',
      name: 'Relative Time Formatting',
      prNumber: 109,
      prTitle: 'Make relative time formatting example reproducible',
      url: 'https://github.com/S-AI-Projects/30-seconds-of-code/pull/109',
      status: 'Open',
      category: 'patterns',
      description:
        'Improved the reproducibility of the relative-time formatting example using Intl.RelativeTimeFormat, controlled inputs, and explicit locale handling, clarifying cases such as today and yesterday.',
      tags: ['JavaScript', 'Intl.RelativeTimeFormat', 'Reproducibility'],
    },
    {
      taskId: 'T046',
      name: 'Value as Number',
      prNumber: 110,
      prTitle: 'Clarify the implementation: Value as Number',
      url: 'https://github.com/S-AI-Projects/30-seconds-of-code/pull/110',
      status: 'Open',
      category: 'dom',
      description:
        'Clarified the distinction between parseFloat() and the HTML input element’s valueAsNumber property, including the behavior of empty input values returning NaN.',
      tags: ['JavaScript', 'HTMLInputElement', 'NaN Handling'],
    },
    {
      taskId: 'T047',
      name: 'Construct URL',
      prNumber: 105,
      prTitle: 'Explain URL construction with step-by-step derivation',
      url: 'https://github.com/S-AI-Projects/30-seconds-of-code/pull/105',
      status: 'Open',
      category: 'patterns',
      description:
        'Improved the explanation of URL construction using template literals and intermediate values, clarifying empty query parameters and boundary cases.',
      tags: ['JavaScript', 'Template Literals', 'URL Parsing'],
    },
    {
      taskId: 'T048',
      name: 'Transpose Matrix',
      prNumber: 116,
      prTitle: 'Document a failure or limitation: Transpose Matrix',
      url: 'https://github.com/S-AI-Projects/30-seconds-of-code/pull/116',
      status: 'Open',
      category: 'testing',
      description:
        'Improved documentation of matrix transposition, covering rectangular matrices, single-row boundary cases, and limitations involving unequal row lengths.',
      tags: ['JavaScript', 'Matrices', 'Edge Cases', 'Limitations'],
    },
    {
      taskId: 'T049',
      name: 'Reorder Function Arguments',
      prNumber: 117,
      prTitle: 'Explain resource behavior: Reorder Function Arguments',
      url: 'https://github.com/S-AI-Projects/30-seconds-of-code/pull/117',
      status: 'Open',
      category: 'testing',
      description:
        'Improved the explanation of resource behavior, including O(k) time complexity, O(k) space complexity, rest-array allocation, and shallow copying of references and primitives.',
      tags: ['JavaScript', 'O(k) Complexity', 'Rest Parameters'],
    },
    {
      taskId: 'T050',
      name: 'Check Array Values Are Truthy',
      prNumber: 118,
      prTitle: 'Protect the example against regression: Check Array Values Are Truthy',
      url: 'https://github.com/S-AI-Projects/30-seconds-of-code/pull/118',
      status: 'Open',
      category: 'testing',
      description:
        'Added regression testing and explained vacuous truth for empty arrays (all([]) === true), comparing every() and some() across mixed and empty arrays using a Node.js checker.',
      tags: ['JavaScript', 'Node.js', 'Regression Tests', 'Vacuous Truth'],
    },
  ],

  projects: [
    {
      id: 'PROJECT 01',
      title: 'Neuralverse',
      subtitle: 'An Interactive Educational Visualizer for Understanding Language Models',
      overview:
        'An interactive browser-based educational website designed to make core concepts behind Large Language Models approachable through hands-on visual demonstrations.',
      accuracyNote:
        'Illustrative educational simulations only — Neuralverse is not a trained language model, operational chatbot, neural-network inference engine, or live LLM API client.',
      problem:
        'Important concepts behind Large Language Models are abstract and difficult for beginners to picture from static diagrams alone.',
      solution:
        'Provides four interactive learning modules covering tokenization, semantic embeddings, multi-head attention, and temperature-controlled next-token sampling.',
      architecture:
        'Browser-based single-page application structured in HTML5, styled with CSS3, driven by client-side JavaScript logic, and rendered via the Canvas 2D API.',
      contribution:
        'Authored the interactive educational experience and its visual demonstrations (AnubhavRai0843/LLM-Project).',
      attributionNote: null,
      features: [
        {
          title: '1. Tokenization',
          detail: 'Divides input text into token-like pieces and displays corresponding token IDs.',
        },
        {
          title: '2. Embeddings',
          detail: 'Interactive 3D-style semantic space showing word clusters and nearest-neighbor similarity.',
        },
        {
          title: '3. Attention',
          detail: 'Multiple attention-head views with curved token arcs and heatmap weight matrices.',
        },
        {
          title: '4. Text Generation',
          detail: 'Illustrative next-token probability bars with temperature slider, generate, and reset controls.',
        },
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Canvas 2D API', 'Responsive Design'],
      links: [
        { label: 'GitHub Repository', url: 'https://github.com/AnubhavRai0843/LLM-Project', primary: true },
        { label: 'Project README Draft', url: './docs/LLM-Project-README.md', primary: false },
      ],
    },
    {
      id: 'PROJECT 02',
      title: 'MiniGit',
      subtitle: 'An Educational Implementation of Git Internals',
      overview:
        'A Python-based educational implementation exploring Git’s internal mechanics, including object storage, content addressing, staging, commits, references, and CLI operations.',
      accuracyNote:
        'Forked educational repository: AnubhavRai0843/minigit1 main currently matches the parent repository (0 commits authored on main). Listed honestly as a codebase explored to learn Git internals—not claimed as independent authorship.',
      problem:
        'Git’s internal object model and plumbing operations are difficult to grasp when interacting only with high-level CLI commands.',
      solution:
        'Implements core version-control internals in readable Python alongside automated tests, static checks, and architecture documentation.',
      architecture:
        'Modular Python CLI package (src/ and tests/) backed by SHA-1 hashing, zlib compression, plain-text staging index, and reference management.',
      contribution:
        'Forked and studied the repository and its architecture documentation to understand Git object storage, hashing, indexing, and test-driven CLI structure.',
      attributionNote:
        'Forked from datascientistabhishek/minigit, which originates from YO-WHATS-UP2/minigit.',
      features: [
        {
          title: 'Object Model',
          detail: 'Blobs, trees, and commits stored with SHA-1 content addressing and zlib compression.',
        },
        {
          title: 'Staging & Refs',
          detail: 'Plain-text staging index representation alongside HEAD, branches, and tag references.',
        },
        {
          title: 'Modular CLI',
          detail: 'Command-line subcommands organized cleanly across src/ with docs/ARCHITECTURE.md.',
        },
        {
          title: 'Quality Tooling',
          detail: 'Automated pytest suite, Git compatibility tests, pytest-cov coverage, Ruff, and Mypy.',
        },
      ],
      stack: ['Python', 'SHA-1', 'zlib', 'pytest', 'Ruff', 'Mypy', 'pytest-cov'],
      links: [
        { label: 'My Fork (minigit1)', url: 'https://github.com/AnubhavRai0843/minigit1', primary: true },
        { label: 'Architecture Docs', url: 'https://github.com/AnubhavRai0843/minigit1/blob/main/docs/ARCHITECTURE.md', primary: false },
        { label: 'Parent Repo', url: 'https://github.com/datascientistabhishek/minigit', primary: false },
        { label: 'Original Source', url: 'https://github.com/YO-WHATS-UP2/minigit', primary: false },
      ],
    },
  ],

  education: {
    degree: 'Bachelor of Technology (B.Tech) in Computer Science and Engineering',
    institution: 'ADYPU X NST',
    currentYear: 'First Year',
    expectedGraduation: '2030',
    interests: ['Artificial Intelligence', 'Data Science', 'Software Development', 'Programming & CS'],
  },

  achievement: {
    title: 'Hacktoberfest 2026 — Certificate of Achievement',
    recognition: 'Participant',
    recipientName: 'Anubhav Rai',
    date: 'October 24–25, 2026',
    organizations: [
      'Major League Hacking (MLH)',
      'DEV',
      'Newton School of Technology',
      'Ajeenkya DY Patil University',
    ],
    signatories: [
      'Mr. Himalay Reddy — Campus Head NST',
      'Mr. Gaurav Gehlot — Director Academics NST',
    ],
    pdfPath: './assets/hacktoberfest-2026-certificate.pdf',
    previewPath: './assets/hacktoberfest-2026-preview.jpg',
  },
};
