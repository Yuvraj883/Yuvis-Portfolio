function About() {
    return (
        <>
            <div className="md:flex hidden flex-col align-middle w-3/5 h-auto m-auto p-12 shadow-lg bg-white my-16">
                <div className="flex">
                    <div className="flex-1 p-4 py-16 ">
                        <img src={require('../assets/web-development.webp')} alt="about-img"
                            className="shadow-md"
                        />

                    </div>
                    <div className="flex-1 p-4">
                        <h3 className="text-blue-500 font-semibold">About Me</h3>
                        <h1 className="font-extrabold text-lg">Applied AI Engineer based in New Delhi, India</h1>
                        <p>
                            I am an Applied AI Engineer with 2 years of full-time experience building production LLM
                            applications, agentic workflows, and evaluation systems. I hold a Bachelor of Technology in
                            Information Technology from Maharaja Surajmal Institute of Technology (GGSIPU), New Delhi
                            (Lateral Entry, 2022–2025). <br />
                            I specialize in Python, FastAPI, Polars, RAG, LangGraph, MCP, OpenAI, Pydantic, and Neo4j —
                            combining applied AI depth with backend engineering, performance optimization, and
                            human-in-the-loop delivery.
                        </p>
                    </div>
                </div>
                <a href="https://drive.google.com/file/d/1xvNq4f3CeqXgyfoXZ_KscJDjOH_O6_7i/view" target="_blank" rel="noopener noreferrer" className="w-4/5"><button className="bg-black text-white font-bold text-lg m-auto p-6 w-3/5 rounded-md">View Resume</button></a>

            </div>

            {/* mobile view */}
            <div className='md:hidden bg-white rounded-md shadow-md w-4/5 m-auto p-4'>
                <div className="flex flex-col">
                    <div className="flex-1 px-4 py-8">
                        <img src={require('../assets/web-development.webp')} alt="about-img"
                            className="shadow-md"
                        />

                    </div>
                    <div className="flex-1 p-4">
                        <h3 className="text-blue-500 font-semibold">About Me</h3>
                        <h1 className="font-extrabold text-lg ">Applied AI Engineer based in New Delhi, India</h1>
                        <p className='p-2'>
                            Applied AI Engineer with 2 years of full-time experience building production LLM
                            applications, agentic workflows, and evaluation systems. B.Tech IT, MSIT (GGSIPU),
                            2022–2025. Working with Python, FastAPI, Polars, RAG, LangGraph, MCP, OpenAI, Pydantic,
                            and Neo4j.
                        </p>

                        <a href="https://drive.google.com/file/d/1xvNq4f3CeqXgyfoXZ_KscJDjOH_O6_7i/view" target="_blank" rel="noopener noreferrer" className="flex justify-center items-center mt-4"><button className="bg-black text-white font-bold text-lg m-auto px-6 rounded-md py-2 w-4/5">View Resume</button></a>

                    </div>
                </div>

            </div>
        </>
    )
}
export default About;
