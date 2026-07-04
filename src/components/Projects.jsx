const projects = [
    {
        title: "Plant Disease Detection",
        image: "/PlantDisease.png",
        featured: true,
        description: "AI-powered plant health analysis with image-based disease detection.",
    },
    {
        title: "Silent Bridge",
        image: "/SilentBridge.png",
        featured: false,
        description: "A smart safety and monitoring experience for bridge infrastructure.",
    },
    {
        title: "ArtLens",
        image: "/ARTLENS.jpg",
        featured: false,
        description: "An immersive tool for visual exploration and creative interaction.",
    },
];

function Projects() {
    return (
        <section id="projects" className="relative z-10 bg-[#050816] px-6 py-24 sm:px-10 lg:px-20">
            <div className="mx-auto max-w-7xl">
                <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
                            Showcase
                        </p>
                        <h2 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
                            Featured Projects
                        </h2>
                    </div>
                    <p className="max-w-xl text-lg text-gray-300">
                        A snapshot of the products and systems I’ve built with a focus on impact, design, and practicality.
                    </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    {projects.map((project, index) => (
                        <div
                            key={project.title}
                            className="group relative min-h-[360px] overflow-hidden rounded-[32px] border border-white/10 bg-white/10 p-0 transition duration-500 hover:scale-[1.01]"
                        >
                            <img
                                src={project.image}
                                alt={project.title}
                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/55 to-transparent" />
                            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-8">
                                <p className="text-sm uppercase tracking-[0.3em] text-blue-300/80">
                                    {index === 0 ? "Featured Project" : `Project ${index + 1}`}
                                </p>
                                <h3 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
                                    {project.title}
                                </h3>
                                <p className="mt-3 max-w-xl text-sm leading-7 text-gray-300 sm:text-base">
                                    {project.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;