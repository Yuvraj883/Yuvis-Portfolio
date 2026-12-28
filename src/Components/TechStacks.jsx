import {
  FaAws,
  FaBolt,
  FaBrain,
  FaChartBar,
  FaCheckCircle,
  FaCogs,
  FaDatabase,
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaJava,
  FaMicrophone,
  FaNodeJs,
  FaProjectDiagram,
  FaPython,
  FaReact,
  FaSearch,
  FaSitemap,
  FaSlidersH,
  FaTable,
} from 'react-icons/fa';
import {
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiRedis,
  SiTailwindcss,
} from 'react-icons/si';

const CAPABILITY_COLUMNS = [
  {
    title: 'AI and data science',
    summary: 'Production LLM workflows, systematic evaluation, and data processing.',
    accent: true,
    items: [
      { name: 'Python', Icon: FaPython },
      { name: 'LLMs & agents', Icon: FaBrain },
      { name: 'RAG & MCP tooling', Icon: FaSearch },
      { name: 'LLM evaluation & QA', Icon: FaCheckCircle },
      { name: 'OpenAI, LangGraph & LangChain', Icon: FaProjectDiagram },
      { name: 'Polars & Pandas', Icon: FaChartBar },
      { name: 'Pydantic & Neo4j', Icon: FaSitemap },
      { name: 'Model fine-tuning (Llama)', Icon: FaSlidersH },
      { name: 'Whisper (speech-to-text)', Icon: FaMicrophone },
    ],
  },
  {
    title: 'Backend and infrastructure',
    summary: 'Low-latency APIs, resilient queues, caching, and cloud deployment.',
    accent: false,
    items: [
      { name: 'FastAPI', Icon: FaBolt },
      { name: 'Node.js & Express', Icon: FaNodeJs },
      { name: 'PostgreSQL', Icon: FaDatabase },
      { name: 'Redis', Icon: SiRedis },
      { name: 'MongoDB', Icon: SiMongodb },
      { name: 'Docker', Icon: FaDocker },
      { name: 'AWS SageMaker', Icon: FaAws },
      { name: 'CI/CD, Helm & GitHub Actions', Icon: FaCogs },
    ],
  },
  {
    title: 'Web and languages',
    summary: 'Modern full-stack interfaces and core engineering languages.',
    accent: false,
    items: [
      { name: 'JavaScript / TypeScript', Icon: SiJavascript },
      { name: 'React.js', Icon: FaReact },
      { name: 'Next.js', Icon: SiNextdotjs },
      { name: 'Tailwind CSS', Icon: SiTailwindcss },
      { name: 'Java', Icon: FaJava },
      { name: 'SQL', Icon: FaTable },
      { name: 'Git', Icon: FaGitAlt },
      { name: 'GitHub', Icon: FaGithub },
    ],
  },
];

function TechStacks() {
  return (
    <section className="bg-[#F4F6F8] border-b border-gray-200 py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#111827]">
            Technical capabilities
          </h2>
          <p className="mt-3 text-base text-[#4B5563]">
            Core tools and domains used across applied AI systems, backend services, and full-stack product delivery.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-8">
          {CAPABILITY_COLUMNS.map((col) => (
            <div
              key={col.title}
              className={`pt-6 border-t-2 ${
                col.accent ? 'border-[#065F46]' : 'border-gray-300'
              }`}
            >
              <h3 className="text-lg font-semibold text-[#111827]">
                {col.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#4B5563] leading-relaxed">
                {col.summary}
              </p>

              <ul className="mt-6 space-y-3">
                {col.items.map(({ name, Icon }) => (
                  <li
                    key={name}
                    className="flex items-center gap-3 text-sm font-medium text-[#1F2937]"
                  >
                    <span
                      className={`w-8 h-8 rounded-md flex items-center justify-center border shrink-0 ${
                        col.accent
                          ? 'bg-[#ECFDF5] border-emerald-200 text-[#065F46]'
                          : 'bg-white border-gray-200 text-[#374151]'
                      }`}
                    >
                      <Icon size={15} />
                    </span>
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TechStacks;
