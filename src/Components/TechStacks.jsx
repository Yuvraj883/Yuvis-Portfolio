import { useState } from 'react'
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
} from 'react-icons/fa'
import {
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiRedis,
  SiTailwindcss,
} from 'react-icons/si'

const STACK_GROUPS = {
  ai: {
    label: 'AI & Data Science',
    mobileLabel: 'AI & Data',
    items: [
      { name: 'Python', bg: 'bg-blue-50', color: 'text-blue-500', Icon: FaPython },
      { name: 'LLMs & Agents', bg: 'bg-purple-50', color: 'text-purple-600', Icon: FaBrain },
      { name: 'RAG & MCP', bg: 'bg-indigo-50', color: 'text-indigo-600', Icon: FaSearch },
      { name: 'LLM Evaluation', bg: 'bg-emerald-50', color: 'text-emerald-600', Icon: FaCheckCircle },
      { name: 'OpenAI / LangGraph', bg: 'bg-slate-100', color: 'text-slate-700', Icon: FaProjectDiagram },
      { name: 'Polars & Pandas', bg: 'bg-amber-50', color: 'text-amber-600', Icon: FaChartBar },
      { name: 'Pydantic & Neo4j', bg: 'bg-rose-50', color: 'text-rose-500', Icon: FaSitemap },
      { name: 'Fine-Tuning', bg: 'bg-cyan-50', color: 'text-cyan-600', Icon: FaSlidersH },
      { name: 'Whisper (STT)', bg: 'bg-teal-50', color: 'text-teal-600', Icon: FaMicrophone },
    ],
  },
  backend: {
    label: 'Backend & Infra',
    mobileLabel: 'Backend',
    items: [
      { name: 'FastAPI', bg: 'bg-emerald-50', color: 'text-emerald-500', Icon: FaBolt },
      { name: 'Node.js', bg: 'bg-green-50', color: 'text-green-500', Icon: FaNodeJs },
      { name: 'PostgreSQL', bg: 'bg-sky-50', color: 'text-sky-700', Icon: FaDatabase },
      { name: 'Redis', bg: 'bg-red-50', color: 'text-red-600', Icon: SiRedis },
      { name: 'MongoDB', bg: 'bg-green-50', color: 'text-green-600', Icon: SiMongodb },
      { name: 'Docker', bg: 'bg-blue-50', color: 'text-blue-600', Icon: FaDocker },
      { name: 'AWS SageMaker', bg: 'bg-orange-50', color: 'text-orange-500', Icon: FaAws },
      { name: 'CI/CD & Helm', bg: 'bg-slate-100', color: 'text-slate-700', Icon: FaCogs },
    ],
  },
  web: {
    label: 'Web & Languages',
    mobileLabel: 'Web & Tools',
    items: [
      { name: 'JS / TypeScript', bg: 'bg-yellow-50', color: 'text-yellow-500', Icon: SiJavascript },
      { name: 'React.js', bg: 'bg-blue-100', color: 'text-blue-500', Icon: FaReact },
      { name: 'Next.js', bg: 'bg-gray-200', color: 'text-black', Icon: SiNextdotjs },
      { name: 'Tailwind CSS', bg: 'bg-blue-50', color: 'text-blue-400', Icon: SiTailwindcss },
      { name: 'Java', bg: 'bg-red-50', color: 'text-red-500', Icon: FaJava },
      { name: 'SQL', bg: 'bg-indigo-50', color: 'text-indigo-500', Icon: FaTable },
      { name: 'Git', bg: 'bg-orange-50', color: 'text-orange-600', Icon: FaGitAlt },
      { name: 'GitHub', bg: 'bg-gray-100', color: 'text-gray-800', Icon: FaGithub },
    ],
  },
}

const TAB_KEYS = ['ai', 'backend', 'web']

function TechStacks() {
  const [activeTab, setActiveTab] = useState('ai')
  const currentGroup = STACK_GROUPS[activeTab]

  return (
    <>
      {/* Desktop view */}
      <div className='md:flex hidden flex-col w-4/5 m-auto justify-center items-center'>
        <h1 className='text-4xl'>Tech Stacks</h1>
        <div className='flex justify-center shadow-lg rounded-md p-2 font-bold text-2xl bg-white m-8 gap-2'>
          {TAB_KEYS.map((key) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={
                activeTab === key
                  ? 'bg-[#E5BA73] text-white py-2 px-8 rounded-md'
                  : 'hover:bg-[#f1f5f9] py-2 px-8 rounded-md'
              }
            >
              {STACK_GROUPS[key].label}
            </button>
          ))}
        </div>
        <div className='flex w-4/5 m-auto items-center justify-center flex-wrap'>
          {currentGroup.items.map(({ name, bg, color, Icon }) => (
            <div key={name} className='flex flex-col items-center m-4'>
              <div className={`rounded-full p-6 ${bg}`}>
                <Icon className={`text-7xl ${color}`} />
              </div>
              <p className='font-semibold text-lg text-center mt-2'>{name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile view */}
      <div className='md:hidden flex flex-col w-full mx-auto my-8 justify-center items-center'>
        <h1 className='text-3xl'>Tech Stacks</h1>
        <div className='flex justify-between shadow-lg rounded-md p-2 font-bold text-base w-[92%] bg-white m-4 gap-1'>
          {TAB_KEYS.map((key) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={
                activeTab === key
                  ? 'bg-[#E5BA73] text-white py-2 px-3 rounded-md flex-1'
                  : 'hover:bg-[#f1f5f9] py-2 px-3 rounded-md flex-1'
              }
            >
              {STACK_GROUPS[key].mobileLabel}
            </button>
          ))}
        </div>
        <div className='flex w-[92%] m-auto justify-center items-center flex-wrap'>
          {currentGroup.items.map(({ name, bg, color, Icon }) => (
            <div key={name} className='flex flex-col items-center m-3'>
              <div className={`rounded-full p-4 ${bg}`}>
                <Icon className={`text-5xl ${color}`} />
              </div>
              <p className='font-semibold text-sm text-center mt-1'>{name}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default TechStacks
