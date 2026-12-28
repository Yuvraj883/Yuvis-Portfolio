import { useState } from 'react';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import projects from './ProjectsArray';

const PIPELINE_STEPS = [
  'Upload long-form video',
  'Whisper transcription',
  '7-signal highlight ranking',
  '1080×1920 clip export',
];

const PREVIEW_CLIPS = [
  {
    time: '00:42 – 01:28',
    score: '94',
    title: 'Key architecture trade-off',
    caption: 'Structured outputs beat free-form parsing under retries.',
    bar: 'w-[94%]',
  },
  {
    time: '08:15 – 09:03',
    score: '89',
    title: 'Evaluation noise floor',
    caption: 'Separate prompt effects from sampling variance first.',
    bar: 'w-[89%]',
  },
  {
    time: '14:09 – 14:51',
    score: '86',
    title: 'Idempotent job queues',
    caption: 'Exponential backoff and crash recovery in PostgreSQL.',
    bar: 'w-[86%]',
  },
];

function parseStack(stack) {
  if (!stack) return [];
  return stack
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function ProjectCard({ project, compact = false }) {
  const tags = parseStack(project.techstack).slice(0, compact ? 4 : 5);

  return (
    <article className="bg-white border border-gray-200 rounded-xl overflow-hidden flex flex-col">
      {project.coverImg && (
        <div className="aspect-video w-full overflow-hidden border-b border-gray-200 bg-gray-100">
          <img
            src={project.coverImg}
            alt={`${project.title} preview`}
            className="w-full h-full object-cover object-top"
            loading="lazy"
          />
        </div>
      )}
      <div className="p-6 flex flex-col flex-1">
        <h3 className={compact ? 'text-lg font-semibold text-[#111827]' : 'text-xl font-semibold text-[#111827]'}>
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#4B5563] flex-1">
          {project.description}
        </p>

        {tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-medium text-[#374151] bg-[#F4F6F8] border border-gray-200 px-2.5 py-1 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-5 pt-4 border-t border-gray-100 flex items-center gap-5 text-sm font-medium">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#065F46] hover:text-[#047857] transition-colors"
            >
              <FaExternalLinkAlt size={12} />
              Live demo
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#4B5563] hover:text-[#111827] transition-colors"
            >
              <FaGithub size={15} />
              Source code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function Projects() {
  const [showAll, setShowAll] = useState(false);

  const flagship = projects.find((p) => p.id === 20);
  const featured = projects.filter((p) => p.id === 8 || p.id === 2);
  const earlier = projects.filter((p) => p.id !== 20 && p.id !== 8 && p.id !== 2);

  return (
    <section className="bg-[#F4F6F8] border-b border-gray-200 py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#111827]">
            Selected work
          </h2>
          <p className="mt-3 text-base text-[#4B5563]">
            Production AI tooling, full-stack web platforms, and earlier engineering builds.
          </p>
        </div>

        {flagship && (
          <div className="mt-10 bg-[#0F172A] text-white rounded-2xl overflow-hidden border border-slate-800">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 p-8 lg:p-12 items-center">
              <div className="lg:col-span-6">
                <p className="text-sm font-medium text-emerald-400">
                  Flagship project
                </p>
                <h3 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                  Clipsy
                </h3>
                <p className="mt-1 text-base text-slate-300">
                  AI video-to-shorts platform
                </p>
                <p className="mt-5 text-sm sm:text-base leading-relaxed text-slate-300">
                  {flagship.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {parseStack(flagship.techstack).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium text-slate-200 bg-slate-800/90 border border-slate-700 px-2.5 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {flagship.live && (
                    <a
                      href={flagship.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium px-5 py-2.5 rounded-md transition-colors"
                    >
                      <FaExternalLinkAlt size={12} />
                      Open live app
                    </a>
                  )}
                  {flagship.github && (
                    <a
                      href={flagship.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-slate-600 hover:border-slate-400 text-white text-sm font-medium px-5 py-2.5 rounded-md transition-colors"
                    >
                      <FaGithub size={16} />
                      View source
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-800">
                    <span className="text-xs font-medium text-slate-300">
                      Processing pipeline
                    </span>
                    <span className="text-xs font-medium text-emerald-400 tabular-nums">
                      1080×1920 vertical output
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {PIPELINE_STEPS.map((step, idx) => (
                      <div
                        key={step}
                        className="bg-slate-800/70 border border-slate-700/80 rounded-lg px-2.5 py-2 text-[11px] leading-snug text-slate-200"
                      >
                        <span className="block text-emerald-400 font-semibold tabular-nums mb-0.5">
                          Step {idx + 1}
                        </span>
                        {step}
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-3">
                    {PREVIEW_CLIPS.map((clip) => (
                      <div
                        key={clip.title}
                        className="bg-slate-950 border border-slate-800 rounded-lg p-3 flex flex-col justify-between aspect-[9/14]"
                      >
                        <div className="flex items-center justify-between text-[10px] text-slate-400 tabular-nums">
                          <span>{clip.time.split(' ')[0]}</span>
                          <span className="text-emerald-400 font-semibold">
                            {clip.score}/100
                          </span>
                        </div>
                        <div className="my-auto py-2">
                          <p className="text-[11px] font-semibold text-white leading-snug">
                            {clip.title}
                          </p>
                          <p className="mt-1.5 text-[10px] text-slate-400 leading-snug hidden sm:block">
                            {clip.caption}
                          </p>
                        </div>
                        <div>
                          <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                            <div className={`h-full bg-emerald-500 ${clip.bar}`} />
                          </div>
                          <span className="mt-1.5 block text-[9px] text-slate-500">
                            Ranked highlight
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {earlier.length > 0 && (
          <div className="mt-10">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              className="inline-flex items-center justify-center border border-gray-300 bg-white text-[#111827] text-sm font-medium px-5 py-2.5 rounded-md hover:border-[#111827] transition-colors"
            >
              {showAll
                ? 'Hide earlier projects'
                : `Show ${earlier.length} earlier projects`}
            </button>

            {showAll && (
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {earlier.map((project) => (
                  <ProjectCard key={project.id} project={project} compact />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;
