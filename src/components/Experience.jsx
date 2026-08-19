import { motion } from 'framer-motion';
import {
  FaTrophy,
  FaMedal,
  FaCode,
  FaRobot,
  FaBrain,
  FaAward,
  FaBug,
  FaProjectDiagram,
  FaLightbulb,
  FaUsers,
  FaRegHandshake,
  FaBullhorn,
} from 'react-icons/fa';

const experiences = [
  {
    title: 'AI Coding Agent / Backend Engineer',
    organization: 'Turing',
    period: 'Jul 2026 – Present',
    description: (
      <ul className="list-disc ml-5 space-y-2 text-gray-700 dark:text-gray-300">
        <li>
          🛠️ Built and extended{' '}
          <span className="font-semibold text-blue-600">
            Python/FastAPI backend services and REST APIs
          </span>
          , including SaaS-style connectors replicating workflows of Slack, Jira,
          Linear, Notion, and Gmail.
        </li>
        <li>
          🤖 Used AI coding agents including{' '}
          <span className="font-semibold text-purple-600">
            Cursor, Claude Code, and Codex
          </span>{' '}
          for development, debugging, testing, and code validation.
        </li>
        <li>
          🧪 Developed{' '}
          <span className="font-semibold text-teal-600">
            unit and integration tests
          </span>{' '}
          and performed structured QA to validate API behavior, edge cases,
          connector fidelity, and end-to-end correctness.
        </li>
        <li>
          📊 Authored{' '}
          <span className="font-semibold text-indigo-600">
            long-horizon AI-agent tasks and evaluation rubrics
          </span>{' '}
          based on real-world workflows and datasets to assess agent performance
          and solution quality.
        </li>
        <li>
          ⚙️ Worked with{' '}
          <span className="font-semibold text-green-600">
            Git, Docker, CI/CD, and microservice architectures
          </span>{' '}
          while participating in code reviews, calibration, and quality
          assessments.
        </li>
      </ul>
    ),
    icon: FaRobot,
  },

  {
    title: 'AI Trainer',
    organization: 'Handshake',
    period: 'Jun 2026 – Present',
    description: (
      <ul className="list-disc ml-5 space-y-2 text-gray-700 dark:text-gray-300">
        <li>
          🧠 Authored{' '}
          <span className="font-semibold text-blue-600">
            Harbor-format agentic benchmark tasks
          </span>{' '}
          end-to-end, including instruction specifications, Dockerized
          environments, reference oracle solutions, and pytest-based verifiers.
        </li>
        <li>
          🐳 Built realistic{' '}
          <span className="font-semibold text-purple-600">
            multi-step data science and ML workflows
          </span>{' '}
          for evaluating frontier coding agents.
        </li>
        <li>
          🔍 Validated tasks through{' '}
          <span className="font-semibold text-teal-600">
            Docker-based oracle and NOP runs
          </span>{' '}
          plus pass@2/pass@5 agent trials, analyzing GPT-5 and Claude Opus
          trajectories to identify failure cruxes.
        </li>
        <li>
          🧪 Engineered{' '}
          <span className="font-semibold text-indigo-600">
            deterministic, seed-swept data generators
          </span>{' '}
          with dual independent implementations to ensure ground-truth
          correctness and task fairness.
        </li>
        <li>
          ✅ Iterated on automated and peer-review feedback to improve{' '}
          <span className="font-semibold text-green-600">
            benchmark quality, tolerance bands, instruction clarity, and timeout
            handling
          </span>
          .
        </li>
      </ul>
    ),
    icon: FaBrain,
  },

  {
    title: 'AI Expert Contributor',
    organization: 'Snorkel AI',
    period: 'Jan 2024 – Present',
    description: (
      <ul className="list-disc ml-5 space-y-2 text-gray-700 dark:text-gray-300">
        <li>
          🤖 Contributed as an{' '}
          <span className="font-semibold text-blue-600">
            AI Expert Contributor
          </span>{' '}
          to AI evaluation and data-quality workflows.
        </li>
        <li>
          🧠 Worked on{' '}
          <span className="font-semibold text-purple-600">
            technical AI evaluation tasks
          </span>{' '}
          involving model behavior, coding tasks, and benchmark quality.
        </li>
        <li>
          🔍 Performed structured{' '}
          <span className="font-semibold text-teal-600">
            review and quality assessment
          </span>{' '}
          to identify correctness, difficulty, and evaluation issues.
        </li>
      </ul>
    ),
    icon: FaAward,
  },

  {
    title: 'AI Engineer',
    organization: 'AirDawg Labs',
    period: 'Apr 2026 – May 2026',
    description: (
      <ul className="list-disc ml-5 space-y-2 text-gray-700 dark:text-gray-300">
        <li>
          🤖 Worked on{' '}
          <span className="font-semibold text-blue-600">
            AI engineering and intelligent software systems
          </span>{' '}
          in a part-time remote role.
        </li>
        <li>
          ⚙️ Contributed to{' '}
          <span className="font-semibold text-purple-600">
            AI-driven development workflows
          </span>{' '}
          and technical implementation.
        </li>
      </ul>
    ),
    icon: FaRobot,
  },

  {
    title: 'SDE Intern',
    organization: 'Xelron AI',
    period: 'Jan 2026 – Mar 2026',
    description: (
      <ul className="list-disc ml-5 space-y-2 text-gray-700 dark:text-gray-300">
        <li>
          🧠 Engineered structured{' '}
          <span className="font-semibold text-blue-600">
            prompt pipelines for LLMs
          </span>{' '}
          to generate high-quality, context-aware Python code for real-world
          repositories.
        </li>
        <li>
          🔍 Validated{' '}
          <span className="font-semibold text-purple-600">
            AI-generated pull requests
          </span>{' '}
          by assessing functional correctness, code quality, and system
          integrity before production integration.
        </li>
        <li>
          🐞 Performed{' '}
          <span className="font-semibold text-red-600">
            multi-turn debugging and prompt refinement
          </span>{' '}
          to systematically reduce errors and improve generation reliability.
        </li>
        <li>
          ⚡ Contributed to scalable{' '}
          <span className="font-semibold text-teal-600">
            AI-assisted development workflows
          </span>{' '}
          by combining automated code generation with rigorous
          human-in-the-loop evaluation.
        </li>
      </ul>
    ),
    icon: FaCode,
  },

  {
    title: 'SDE Backend Intern',
    organization: 'Futwork',
    period: 'Aug 2025 – Dec 2025',
    description: (
      <ul className="list-disc ml-5 space-y-2 text-gray-700 dark:text-gray-300">
        <li>
          🚀 Developed{' '}
          <span className="font-semibold text-blue-600">
            3 RESTful APIs
          </span>{' '}
          for Call Script, Transcript, and Analysis using Gemini AI.
        </li>
        <li>
          📞 Processed{' '}
          <span className="font-semibold text-purple-600">
            1000+ AI-user call workflows
          </span>{' '}
          for automated conversation analysis.
        </li>
        <li>
          📈 Improved{' '}
          <span className="font-semibold text-green-600">
            call-stage detection accuracy by 40%
          </span>{' '}
          across Introduction, Greeting, Purchase Quality, Context Sharing,
          and Conclusion stages.
        </li>
        <li>
          🔐 Built a{' '}
          <span className="font-semibold text-red-600">
            PII masking system
          </span>{' '}
          using regex-based pattern matching to detect and redact sensitive
          information.
        </li>
        <li>
          🛡️ Detected and redacted{' '}
          <span className="font-semibold text-teal-600">
            95%+ of sensitive data
          </span>{' '}
          including phone numbers, names, addresses, bank details, IFSC, and
          Aadhaar, reducing data privacy risks.
        </li>
      </ul>
    ),
    icon: FaBug,
  },

  {
    title: 'Summer Research Intern',
    organization: 'Indian Space Academy',
    period: 'Jun 2025 – Jul 2025',
    description: (
      <ul className="list-disc ml-5 space-y-2 text-gray-700 dark:text-gray-300">
        <li>
          🧩 Participated in{' '}
          <span className="font-semibold text-blue-600">
            120 hours of intensive training and project work
          </span>{' '}
          on{' '}
          <span className="font-medium text-indigo-600">
            Data-Driven Astronomy
          </span>
          .
        </li>
        <li>
          💻 Engineered core features using{' '}
          <span className="font-semibold text-purple-600">Python</span> and{' '}
          <span className="font-semibold text-teal-600">Machine Learning</span>
          .
        </li>
      </ul>
    ),
    icon: FaBug,
  },

  {
    title: 'LeetCode',
    organization: 'DSA Practice',
    period: 'Ongoing',
    description: (
      <ul className="list-disc ml-5 space-y-2 text-gray-700 dark:text-gray-300">
        <li>
          🧠 Solved{' '}
          <span className="font-semibold text-orange-600">
            500+ problems
          </span>{' '}
          on{' '}
          <a
            href="https://leetcode.com/u/Astrone_1/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-orange-500 hover:underline hover:text-orange-600 transition duration-200"
          >
            LeetCode
          </a>
        </li>
        <li>
          ⚙️ Built a solid foundation in{' '}
          <span className="font-semibold text-purple-600">
            Data Structures & Algorithms
          </span>{' '}
          through daily practice.
        </li>
      </ul>
    ),
    icon: FaCode,
  },

  {
    title: 'Flipkart GRiD 7.0 (2025)',
    organization: 'Software Development Track',
    period: '2025',
    description: (
      <ul className="list-disc ml-5 space-y-2 text-gray-700 dark:text-gray-300">
        <li>
          <span className="text-green-600 font-bold">
            Qualified for Round 1
          </span>{' '}
          out of lakhs of participants.
        </li>
        <li>
          Solved{' '}
          <span className="font-semibold text-blue-600">
            complex algorithmic challenges
          </span>{' '}
          showcasing strong problem-solving skills.
        </li>
      </ul>
    ),
    icon: FaTrophy,
  },

  {
    title: 'Internal Smart India Hackathon',
    organization: '7th Place – IIIT Bhagalpur',
    period: '2023',
    description: (
      <ul className="list-disc ml-5 space-y-2 text-gray-700 dark:text-gray-300">
        <li>
          Built{' '}
          <span className="text-cyan-500 font-semibold">
            a trip planner website
          </span>{' '}
          with exploring and search features.
        </li>
        <li>
          Designed{' '}
          <span className="font-medium text-green-600">
            intuitive UI/UX
          </span>{' '}
          for a streamlined visitor experience.
        </li>
      </ul>
    ),
    icon: FaRobot,
  },
];
