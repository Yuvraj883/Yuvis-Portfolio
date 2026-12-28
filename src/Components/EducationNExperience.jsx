import { useState } from 'react';

const EXPERIENCE = [
  {
    period: 'Dec 2025 – Present',
    location: 'Gurugram, India',
    company: 'ZS',
    role: 'Data Analytics Associate (Applied AI & Backend Engineering)',
    bullets: [
      'Designed an LLM-powered HCP digital-twin pipeline (OpenAI, Pydantic, Neo4j) with holdout datasets to compare simulated responses against real market-research data.',
      'Built a three-tier LLM QA framework (verified, review required, rejected) with canary and blind items plus groundedness audits; evaluated SSR and SACD approaches and ran noise-floor analysis.',
      'Built RAG- and MCP-based tooling that cut runtime 4× via indexing, async processing, and multithreading; migrated ingestion from Pandas to Polars for 7× faster processing and 40% lower memory use.',
    ],
    skills: ['Python', 'OpenAI', 'Pydantic', 'Neo4j', 'RAG', 'MCP', 'LLM Evaluation', 'Polars', 'Pandas'],
  },
  {
    period: 'Jan 2025 – Nov 2025',
    location: 'Gurugram, India',
    company: 'Hawk MarTech',
    role: 'Backend & AI Engineer (SDE-I)',
    bullets: [
      'Led an agentic news-publishing workflow reducing publishing time from 10–12 minutes to under 2 minutes with LLM summarization, independent LLM review, de-duplication, pre-filled metadata, and Slack approval.',
      'Fine-tuned a Llama model on Kaggle and Colab GPUs and deployed it on AWS SageMaker, replacing the OpenAI API for commentary generation and cutting AI infrastructure costs by 80%.',
      'Reduced API latency by 90% (1.2s to under 100ms) for OneTurf News (1M+ users) through query optimization, targeted indexing, and Redis caching.',
    ],
    skills: ['Python', 'Node.js', 'GraphQL', 'Redis', 'AWS SageMaker', 'Fine-Tuning', 'LangChain', 'Agents'],
  },
];

const EDUCATION = [
  {
    period: '2022 – 2025',
    meta: 'Lateral Entry',
    institution: 'Maharaja Surajmal Institute of Technology, GGSIPU',
    degree: 'BTech in Information Technology — 8.1 / 10 CGPA',
    bullets: [
      '2nd Place at Front End Challenge, Maharaja Agrasen Institute of Technology (April 2024).',
      '2nd Place at IIC MSIT Ideathon for PC-MSIT (May 2024).',
      'Headed organization of the Robo War event at MSIT’s annual tech fest (January 2024).',
      'Participated in the Google Solution Challenge and contributed to GDSC-MSIT as a web developer (Dec 2022 – Jul 2023).',
      'Won the Inter Department Football Tournament 2022 (joint top scorer) and earned 6 track-and-field medals at Annual Sports Days.',
    ],
  },
  {
    period: '2019 – 2022',
    meta: 'Rank 3 in dept.',
    institution: 'Ambedkar Institute of Technology, DSEU',
    degree: 'Diploma in Computer Engineering — 85.7%',
    bullets: [
      'Secured 3rd rank in the Computer Engineering department.',
      'Completed an internship at DSEU and interacted with the then Deputy CM & Education Minister Shri Manish Sisodiya.',
      'Served as Class Representative for 5 semesters.',
    ],
  },
];

function EducationNExperience() {
  const [activeTab, setActiveTab] = useState('experience');

  return (
    <section className="bg-white border-b border-gray-200 py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#111827]">
              Experience & education
            </h2>
            <p className="mt-3 text-base text-[#4B5563]">
              Production engineering roles and academic background.
            </p>
          </div>

          <div
            className="inline-flex border-b border-gray-200 self-start sm:self-auto"
            role="tablist"
            aria-label="Career and education tabs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'experience'}
              onClick={() => setActiveTab('experience')}
              className={`px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors ${
                activeTab === 'experience'
                  ? 'border-[#065F46] text-[#111827]'
                  : 'border-transparent text-[#4B5563] hover:text-[#111827]'
              }`}
            >
              Experience
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'education'}
              onClick={() => setActiveTab('education')}
              className={`px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors ${
                activeTab === 'education'
                  ? 'border-[#065F46] text-[#111827]'
                  : 'border-transparent text-[#4B5563] hover:text-[#111827]'
              }`}
            >
              Education & honors
            </button>
          </div>
        </div>

        <div className="mt-10 border-b border-gray-200">
          {activeTab === 'experience'
            ? EXPERIENCE.map((item) => (
                <div
                  key={item.company}
                  className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-4 md:gap-10 py-8 border-t border-gray-200"
                >
                  <div>
                    <p className="text-sm font-medium text-[#111827] tabular-nums">
                      {item.period}
                    </p>
                    <p className="mt-1 text-sm text-[#4B5563]">{item.location}</p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#111827]">
                      {item.company}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#065F46]">
                      {item.role}
                    </p>
                    <ul className="mt-4 space-y-2.5 text-sm sm:text-base leading-relaxed text-[#374151] list-disc pl-5 max-w-3xl">
                      {item.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs font-medium text-[#374151] bg-[#F4F6F8] border border-gray-200 px-2.5 py-1 rounded"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))
            : EDUCATION.map((item) => (
                <div
                  key={item.institution}
                  className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-4 md:gap-10 py-8 border-t border-gray-200"
                >
                  <div>
                    <p className="text-sm font-medium text-[#111827] tabular-nums">
                      {item.period}
                    </p>
                    <p className="mt-1 text-sm text-[#4B5563]">{item.meta}</p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#111827]">
                      {item.institution}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#065F46]">
                      {item.degree}
                    </p>
                    <ul className="mt-4 space-y-2 text-sm sm:text-base leading-relaxed text-[#374151] list-disc pl-5 max-w-3xl">
                      {item.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}

export default EducationNExperience;
