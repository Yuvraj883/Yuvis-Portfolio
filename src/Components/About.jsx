const RESUME_URL = 'https://drive.google.com/file/d/1xvNq4f3CeqXgyfoXZ_KscJDjOH_O6_7i/view';

const SUMMARY_ROWS = [
  { label: 'Current role', value: 'Data Analytics Associate at ZS (Applied AI & Backend)' },
  { label: 'Location', value: 'New Delhi / Gurugram, India' },
  { label: 'Education', value: 'BTech IT, MSIT (GGSIPU), 2022–2025, 8.1 / 10 CGPA' },
  { label: 'Prior degree', value: 'Diploma in Computer Engineering, DSEU, 85.7% (Rank 3)' },
  { label: 'Recognition', value: '2nd Place MAIT Front End Challenge; 2nd Place IIC MSIT Ideathon' },
];

function About() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#111827]">
              About
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#374151] max-w-2xl">
              I am an Applied AI Engineer with 2 years of full-time experience building production LLM applications, agentic workflows, and evaluation frameworks. My work focuses on translating research ideas into measurable experiments, integrating language models with structured data, and shipping reliable AI-enabled services on cloud infrastructure.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#374151] max-w-2xl">
              Alongside systems engineering, I enjoy enabling teams around me — I organized and led a company AI hackathon, mentored colleagues on local LLM setup and implementation, and delivered internal workshops comparing RAG versus fine-tuning and practical model-selection trade-offs.
            </p>
            <div className="mt-8">
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-[#111827] text-white text-sm font-medium px-5 py-3 rounded-md hover:bg-[#065F46] transition-colors"
              >
                Open full resume
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <dl className="border-t border-gray-200">
              {SUMMARY_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="py-4 border-b border-gray-200 grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-1 sm:gap-4"
                >
                  <dt className="text-sm font-medium text-[#4B5563]">
                    {row.label}
                  </dt>
                  <dd className="text-sm font-medium text-[#111827]">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
