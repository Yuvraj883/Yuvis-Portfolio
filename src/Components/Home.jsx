import { Link } from 'react-scroll';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const RESUME_URL = 'https://drive.google.com/file/d/1xvNq4f3CeqXgyfoXZ_KscJDjOH_O6_7i/view';

const IMPACT_METRICS = [
  {
    value: '7×',
    label: 'Faster ingestion pipeline',
    detail: 'Migrated Pandas workflows to Polars with 40% lower memory use.',
  },
  {
    value: '4×',
    label: 'Faster RAG & MCP runtime',
    detail: 'Reduced turnaround through indexing, async I/O, and multithreading.',
  },
  {
    value: '80%',
    label: 'Lower AI inference cost',
    detail: 'Fine-tuned Llama and deployed it on AWS SageMaker.',
  },
  {
    value: '90%',
    label: 'Lower API latency',
    detail: 'Cut response time from 1.2s to under 100ms for 1M+ users.',
  },
];

function Home() {
  return (
    <section className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 pt-14 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#065F46] mb-4">
              Data Analytics Associate at ZS &nbsp;|&nbsp; New Delhi / Gurugram
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#111827] max-w-2xl">
              Applied AI Engineer building production LLM systems and evaluation frameworks.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[#4B5563] max-w-xl">
              I turn research methods into reliable, measurable software — spanning agentic workflows, structured LLM evaluation, high-throughput data pipelines, and cloud backend services.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="projects"
                smooth={true}
                duration={350}
                offset={-64}
                className="inline-flex items-center justify-center bg-[#065F46] text-white text-sm font-medium px-5 py-3 rounded-md hover:bg-[#047857] transition-colors cursor-pointer"
              >
                View selected work
              </Link>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center border border-gray-300 text-[#111827] text-sm font-medium px-5 py-3 rounded-md hover:border-[#111827] hover:bg-gray-50 transition-colors"
              >
                Open resume
              </a>
              <div className="flex items-center gap-3 ml-1">
                <a
                  href="https://www.linkedin.com/in/yuvraj-singh-2942781a3/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Yuvraj Singh on LinkedIn"
                  className="p-2 text-[#4B5563] hover:text-[#111827] transition-colors"
                >
                  <FaLinkedin size={22} />
                </a>
                <a
                  href="https://github.com/Yuvraj883"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Yuvraj Singh on GitHub"
                  className="p-2 text-[#4B5563] hover:text-[#111827] transition-colors"
                >
                  <FaGithub size={22} />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            <div className="w-full max-w-[340px] lg:max-w-[360px] aspect-square rounded-xl overflow-hidden border border-gray-200 bg-[#F4F6F8]">
              <img
                src="/images/Yuvraj13.jpeg"
                alt="Portrait of Yuvraj Singh"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 lg:mt-20 pt-8 border-t border-gray-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {IMPACT_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col">
              <span className="text-3xl lg:text-4xl font-semibold tracking-tight text-[#111827] tabular-nums">
                {metric.value}
              </span>
              <span className="mt-1.5 text-sm font-semibold text-[#111827]">
                {metric.label}
              </span>
              <span className="mt-1 text-sm text-[#4B5563] leading-relaxed">
                {metric.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Home;
