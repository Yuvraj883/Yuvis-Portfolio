import { useState } from 'react'
const EducationNExperience = () => {
  const [education, setEducation] = useState('false')
  const [experience, setExperience] = useState('true')

  const handleEducation = () => {
    setEducation('true')
    setExperience('false')
  }

  const handleExperience = () => {
    setExperience('true')
    setEducation('false')
  }

  return (
    <>
      <div className='my-24 h-auto p-12 md:block hidden'>
        <h1 className='text-3xl  text-center m-8'>Education & Experience</h1>

        <div className='flex flex-row justify-center items-center font-bold mb-8 rounded-md bg-white p-2 w-min mx-auto text-2xl'>
          <button
            onClick={handleEducation}
            className={
              education === 'true'
                ? 'm-2 px-8 py-2 bg-[#E5BA73] rounded-md cursor-pointer text-white text-2xl'
                : 'm-2 px-8 py-2 bg-white rounded-md cursor-pointer text-black hover:bg-[#f1f5f9]'
            }
          >
            Education
          </button>
          <button
            onClick={handleExperience}
            className={
              experience === 'true'
                ? 'm-2 px-8 py-2 bg-[#E5BA73] rounded-md cursor-pointer text-white text-2xl'
                : 'm-2 px-8 py-2 bg-white rounded-md cursor-pointer text-black hover:bg-[#f1f5f9]'
            }
          >
            Experience
          </button>
        </div>
        {
          // Education
          education === 'true' && (
            <div className='relative flex flex-col gap-8 max-w-6xl mx-auto'>
              <div className='border-l-2 h-full absolute left-[50%] top-0 border-solid border-black'></div>

              <div className='relative flex justify-start'>
                <div className='absolute w-[30px] h-[30px] top-8 rounded-full bg-black left-[50%] -translate-x-1/2'></div>
                <div className='bg-white p-6 text-black w-[45%] rounded-md shadow-xl'>
                  <h1 className='font-bold text-2xl '>
                    Maharaja Surajmal Institute of Technology | GGSIPU
                  </h1>
                  <h3 className='font-semibold text-gray-500'>
                    BTech in Information Technology | 2022–2025 (Lateral Entry)
                  </h3>
                  <ul className='text-gray-500 p-2 pl-5'>
                    <li className='list-disc mx-0'>
                      Completed Graduation with 8.1/10 CGPA.
                    </li>
                    <li className='list-disc mx-0'>
                      2nd Place – Front End Challenge organized at Maharaja
                      Agrasen Institute of Technology (MAIT). (April 2024)
                    </li>
                    <li className='list-disc mx-0'>
                      2nd Place – IIC MSIT Ideathon for PC-MSIT. (May 2024)
                    </li>
                    <li className='list-disc mx-0'>
                      Headed the organization of the Robo War event in the
                      Annual Tech Fest of MSIT. (January 2024)
                    </li>
                    <li className='list-disc mx-0'>
                      Participated in the Google Solution Challenge and
                      contributed to the Google Developer Students Club
                      (GDSC-MSIT) as a web developer. (December 2022–July 2023)
                    </li>
                    <li className='list-disc mx-0'>
                      Won Inter Department Football Tournament 2022 with IT
                      Department. (December 2023)
                    </li>
                    <li className='list-disc mx-0'>
                      Joint top scorer of the Inter Department Tournament 2022.
                      (December 2023)
                    </li>
                    <li className='list-disc mx-0'>
                      Won 6 medals at the Annual Sports Days in track and field
                      events. (April 2023–January 2024)
                    </li>
                  </ul>
                </div>
              </div>

              <div className='relative flex justify-end'>
                <div className='absolute w-[30px] h-[30px] top-8 rounded-full bg-black left-[50%] -translate-x-1/2'></div>
                <div className='bg-white p-6 text-black w-[45%] rounded-md shadow-xl'>
                  <h1 className='font-bold text-2xl '>
                    Ambedkar Institute of Technology | DSEU
                  </h1>
                  <h3 className='font-semibold text-gray-500'>
                    Diploma in Computer Engineering | 2019–2022
                  </h3>
                  <ul className='text-gray-500 p-2 pl-5'>
                    <li className='list-disc mx-0'>
                      Secured 85.7% in diploma, 3rd rank in the Computer
                      Engineering department.
                    </li>
                    <li className='list-disc mx-0'>
                      Did an internship at DSEU and got to interact with the
                      then Deputy CM & Education Minister Shri Manish Sisodiya
                      ji.
                    </li>
                    <li className='list-disc mx-0'>
                      Been Class Representative for 5 semesters.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )
        }
        {
          // Experience
          experience === 'true' && (
            <div className='relative flex flex-col gap-8 max-w-6xl mx-auto'>
              <div className='border-l-2 h-full absolute left-[50%] top-0 border-solid border-black shadow-xl'></div>

              <div className='relative flex justify-start'>
                <div className='absolute w-[30px] h-[30px] top-8 rounded-full bg-black left-[50%] -translate-x-1/2'></div>
                <div className='bg-white p-6 text-black w-[45%] rounded-md shadow-xl'>
                  <h1 className='font-bold text-2xl '>ZS</h1>
                  <h3 className='font-semibold text-gray-600'>
                    Data Analytics Associate (Applied AI & Backend Engineering) | Dec 2025 - Present | Gurugram, India
                  </h3>
                  <ul className='text-gray-500 p-2 pl-5 space-y-1'>
                    <li className='list-disc mx-0'>
                      Designed an LLM-powered HCP digital-twin pipeline (OpenAI, Pydantic, Neo4j) with holdout datasets to compare simulated responses with real market-research data.
                    </li>
                    <li className='list-disc mx-0'>
                      Built a three-tier LLM QA framework (verified / review required / rejected) with canary and blind items and groundedness audits; evaluated SSR and SACD approaches and ran noise-floor analysis.
                    </li>
                    <li className='list-disc mx-0'>
                      Built RAG- and MCP-based tooling (4× faster runtime via indexing, async processing, and multithreading) and migrated ingestion from Pandas to Polars (7× faster, 40% lower memory use).
                    </li>
                    <li className='list-disc mx-0'>
                      Skills: Python, OpenAI, Pydantic, Neo4j, RAG, MCP, LLM Evaluation, Polars, Pandas.
                    </li>
                  </ul>
                </div>
              </div>

              <div className='relative flex justify-end'>
                <div className='absolute w-[30px] h-[30px] top-8 rounded-full bg-black left-[50%] -translate-x-1/2'></div>
                <div className='bg-white p-6 text-black w-[45%] rounded-md shadow-xl'>
                  <h1 className='font-bold text-2xl '>Hawk MarTech</h1>
                  <h3 className='font-semibold text-gray-600'>
                    Backend & AI Engineer (SDE-I) | Jan 2025 - Nov 2025 | Gurugram, India
                  </h3>
                  <ul className='text-gray-500 p-2 pl-5 space-y-1'>
                    <li className='list-disc mx-0'>
                      Led an agentic news-publishing workflow reducing publishing time from 10–12 minutes to under 2 minutes with LLM summarization, independent LLM review, de-duplication, pre-filled metadata, and Slack approval.
                    </li>
                    <li className='list-disc mx-0'>
                      Fine-tuned a Llama model on Kaggle and Colab GPUs and deployed it on AWS SageMaker, replacing OpenAI API for commentary generation and cutting AI infrastructure costs by 80%.
                    </li>
                    <li className='list-disc mx-0'>
                      Reduced API latency by 90% (1.2s to under 100ms) for OneTurf News (1M+ users) through query optimization, targeted indexing, and Redis caching.
                    </li>
                    <li className='list-disc mx-0'>
                      Skills: Python, Node.js, GraphQL, Redis, AWS SageMaker, Fine-Tuning, LangChain, Agents.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )
        }
      </div>
      {/* Small screen  view */}
      <div className='my-24 h-auto p-6 md:hidden block'>
        <h1 className='text-3xl  text-center m-8'>Education & Experience</h1>

        <div className='flex flex-row justify-center items-center font-bold mb-8 rounded-md bg-white p-1 w-min mx-auto text-xl'>
          <button
            onClick={handleEducation}
            className={
              education === 'true'
                ? 'm-2 px-2 py-1 bg-[#E5BA73] rounded-md cursor-pointer text-white text-2xl'
                : 'm-2 px-2 py-1 bg-white rounded-md cursor-pointer text-black hover:bg-[#f1f5f9]'
            }
          >
            Education
          </button>
          <button
            onClick={handleExperience}
            className={
              experience === 'true'
                ? 'm-2 px-2 py-1 bg-[#E5BA73] rounded-md cursor-pointer text-white text-2xl'
                : 'm-2 px-2 py-1 bg-white rounded-md cursor-pointer text-black hover:bg-[#f1f5f9]'
            }
          >
            Experience
          </button>
        </div>
        {education === 'true' && (
          <div className='flex border-l-4 border-black h-108 flex-col '>
            <div className='bg-white p-4 text-black w-[100%] rounded-md ml-8 float-left relative shadow-xl '>
              <div className='absolute w-[30px] h-[30px]  my-auto rounded-full bg-black left-[-14%] top-[50%]  '></div>

              <h1 className='font-bold text-xl '>
                Maharaja Surajmal Institute of Technology | GGSIPU
              </h1>
              <h3 className='font-semibold text-gray-600'>
                BTech in Information Technology | 2022–2025 (Lateral Entry)
              </h3>
              <ul className='text-gray-500 p-2 pl-5'>
                <li className='list-disc mx-0'>Completed Graduation with 8.1/10 CGPA.</li>
                <li className='list-disc mx-0'>2nd Place – Front End Challenge, MAIT (April 2024).</li>
                <li className='list-disc mx-0'>2nd Place – IIC MSIT Ideathon (May 2024).</li>
              </ul>
            </div>

            <div className='bg-white p-4 text-black w-[100%] rounded-md ml-8 float-left relative shadow-xl mt-8'>
              <div className='absolute w-[30px] h-[30px]  my-auto rounded-full bg-black left-[-14%] top-[50%]  '></div>

              <h1 className='font-bold text-xl '>
                Ambedkar Institute of Technology | DSEU
              </h1>
              <h3 className='font-semibold text-gray-600'>
                Diploma in Computer Engineering | 2019–2022
              </h3>

              <ul className='text-gray-500 p-2 pl-5'>
                <li className='list-disc mx-0'>
                  Secured 85.7% in diploma, 3rd rank in the Computer Engineering
                  department.
                </li>
                <li className='list-disc mx-0'>
                  Did an internship at DSEU and got to interact with the then
                  Deputy CM & Education Minister Shri Manish Sisodiya ji.
                </li>
                <li className='list-disc mx-0'>
                  Been Class Representative for 5 semesters.
                </li>
              </ul>
            </div>
          </div>
        )}

        {experience === 'true' && (
          <div className='flex border-l-4 border-black h-108 flex-col '>
            <div className='bg-white p-4 text-black w-[100%] rounded-md ml-8 float-left relative shadow-xl '>
              <div className='absolute w-[30px] h-[30px]  my-auto rounded-full bg-black left-[-14%] top-[50%]  '></div>

              <h1 className='font-bold text-xl '>ZS</h1>
              <h3 className='font-semibold text-gray-600'>
                Data Analytics Associate (Applied AI & Backend) | Dec 2025 - Present
              </h3>
              <ul className='text-gray-500 p-2 pl-5 space-y-1'>
                <li className='list-disc mx-0'>
                  LLM-powered HCP digital-twin pipeline (OpenAI, Pydantic, Neo4j) with holdout evaluation.
                </li>
                <li className='list-disc mx-0'>
                  Three-tier LLM QA framework, SSR/SACD evaluations, and noise-floor analysis.
                </li>
                <li className='list-disc mx-0'>
                  RAG/MCP tooling (4× faster) & Pandas-to-Polars migration (7× faster, 40% less memory).
                </li>
              </ul>
            </div>

            <div className='bg-white p-4 text-black w-[100%] rounded-md ml-8 float-left relative shadow-xl mt-8'>
              <div className='absolute w-[30px] h-[30px]  my-auto rounded-full bg-black left-[-14%] top-[50%]  '></div>

              <h1 className='font-bold text-xl '>Hawk MarTech</h1>
              <h3 className='font-semibold text-gray-600'>
                Backend & AI Engineer (SDE-I) | Jan 2025 - Nov 2025
              </h3>

              <ul className='text-gray-500 p-2 pl-5 space-y-1'>
                <li className='list-disc mx-0'>
                  Agentic news-publishing workflow (10–12 min → under 2 min) with Slack human approval.
                </li>
                <li className='list-disc mx-0'>
                  Fine-tuned Llama deployed on AWS SageMaker, cutting AI infra costs by 80%.
                </li>
                <li className='list-disc mx-0'>
                  API latency cut 90% (1.2s → &lt;100ms) for 1M+ user platform via indexing & Redis.
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
export default EducationNExperience
