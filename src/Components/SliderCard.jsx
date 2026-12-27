import { useState } from 'react';
import { BsGithub } from 'react-icons/bs';
import { RiExternalLinkFill } from 'react-icons/ri';

function SliderCard(props) {
    const [imageLoaded, setImageLoaded] = useState(false);

    const handleImageLoad = () => {
        setImageLoaded(true);
    };

    const project = props?.props;
    const hasCover = Boolean(project?.coverImg);

    return (
        <>
            <div className={props.centerCard === 'true' ? "md:flex hidden flex-col w-auto m-4 shadow-2xl rounded-md p-4 bg-white " : "md:flex hidden flex-col w-[1/4] m-4 shadow-md rounded-md p-4 bg-[#f4f4f5] "}>
                {/* Animated image loading or styled fallback when no cover image is provided */}
                <div className={`relative overflow-hidden h-48 w-96 rounded ${hasCover && imageLoaded ? 'animate-slide-in' : ''}`}>
                    {hasCover ? (
                        <img
                            src={project.coverImg}
                            alt={project?.title || "Project Cover Img"}
                            className={`object-cover h-full w-full ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                            onLoad={handleImageLoad}
                        />
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full w-full bg-gradient-to-br from-slate-900 via-indigo-900 to-blue-900 text-white p-6 text-center">
                            <span className="text-xs uppercase tracking-widest text-blue-200 mb-2">Featured Project</span>
                            <span className="text-2xl font-bold leading-tight">{project?.title}</span>
                        </div>
                    )}
                </div>
                <h1 className='font-semibold text-xl text-gray-700 mt-2 underline'>{project?.title}</h1>
                <p className={props.centerCard === 'true' ? 'text-gray-600 h-12 m-1 overflow-hidden line-clamp-2' : 'line-clamp-2 m-1  text-gray-600 h-12 overflow-hidden'}>
                    <b>Description: </b> {project?.description}
                </p>
                <p className='p-1 text-gray-500 h-12 overflow-hidden line-clamp-2'>
                    <b className='text-gray-600'>Tech Stack: </b> {project?.techstack}
                </p>
                <div className='flex gap-2'>
                    {project?.github && (
                        <a href={project.github} className='p-1 hover:text-blue-700 text-gray-600 font-semibold text-md' target='_blank' rel='noopener noreferrer'>
                            Code <BsGithub className='inline' />
                        </a>
                    )}
                    {project?.live && (
                        <a href={project.live} className="p-1 hover:text-blue-700 font-semibold text-md  text-gray-600" target='_blank' rel='noopener noreferrer'>
                            Live Demo <RiExternalLinkFill className='inline' />
                        </a>
                    )}
                </div>
            </div>
            {/* Mobile view */}
            <div className="md:hidden m-auto flex flex-col w-[95%]  shadow-md rounded-md p-2 bg-white">
                {/* Animated image loading or styled fallback when no cover image is provided */}
                <div className={`relative overflow-hidden rounded ${hasCover && imageLoaded ? 'animate-slide-in' : ''}`}>
                    {hasCover ? (
                        <img
                            src={project.coverImg}
                            alt={project?.title || "Project Name"}
                            className={`object-cover h-48 w-64 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                            onLoad={handleImageLoad}
                        />
                    ) : (
                        <div className="flex flex-col items-center justify-center h-48 w-64 bg-gradient-to-br from-slate-900 via-indigo-900 to-blue-900 text-white p-4 text-center">
                            <span className="text-[10px] uppercase tracking-widest text-blue-200 mb-1">Featured Project</span>
                            <span className="text-xl font-bold leading-tight">{project?.title}</span>
                        </div>
                    )}
                </div>
                <h1 className='font-semibold text-xl mt-2 line-clamp-1  text-gray-700 underline'>{project?.title}</h1>
                <p className='line-clamp-2 text-gray-600 overflow-hidden h-12 m-1'>
                    <b>Description: </b> {project?.description}
                </p>
                <p className='p-1 text-gray-500 h-12 line-clamp-3'>
                    <b className='text-gray-600'>Tech Stack: </b> {project?.techstack}
                </p>
                <div className='flex gap-2'>
                    {project?.github && (
                        <a href={project.github} className='p-1 hover:text-blue-700 text-gray-600 font-semibold text-md' target='_blank' rel='noopener noreferrer'>
                            Code <BsGithub className='inline' />
                        </a>
                    )}
                    {project?.live && (
                        <a href={project.live} className="p-1 hover:text-blue-700 font-semibold text-md" target='_blank' rel='noopener noreferrer'>
                            Live Demo <RiExternalLinkFill className='inline' />
                        </a>
                    )}
                </div>
            </div>
        </>
    );
}

export default SliderCard;
