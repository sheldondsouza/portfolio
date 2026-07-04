import { motion } from "framer-motion";
import { FaDocker, FaPython, FaReact } from "react-icons/fa";
import { SiCplusplus, SiKubernetes, SiMongodb, SiNodedotjs, SiTensorflow } from "react-icons/si";

const skills = [
    {
        name: "React",
        icon: FaReact,
        color: "from-cyan-400 to-blue-500",
        description: "High-performance interfaces with modern component systems.",
    },
    {
        name: "Python",
        icon: FaPython,
        color: "from-sky-400 to-indigo-500",
        description: "Automation, APIs, and AI pipelines built with clean logic.",
    },
    {
        name: "TensorFlow",
        icon: SiTensorflow,
        color: "from-orange-400 to-pink-500",
        description: "Training and deploying deep learning models with precision.",
    },
    {
        name: "Docker",
        icon: FaDocker,
        color: "from-blue-400 to-cyan-500",
        description: "Containerized deployments for consistent development workflows.",
    },
    {
        name: "Kubernetes",
        icon: SiKubernetes,
        color: "from-emerald-400 to-teal-500",
        description: "Orchestrating resilient containerized systems at scale.",
    },
    {
        name: "Node.js",
        icon: SiNodedotjs,
        color: "from-emerald-500 to-lime-600",
        description: "Scalable backend services and event-driven applications.",
    },
    {
        name: "MongoDB",
        icon: SiMongodb,
        color: "from-green-500 to-emerald-600",
        description: "Flexible document databases for modern app data needs.",
    },
    {
        name: "C++",
        icon: SiCplusplus,
        color: "from-violet-500 to-indigo-600",
        description: "Efficient systems programming and performance-focused development.",
    },
];

function Skills() {
    return (
        <section id="skills" className="relative z-10 bg-[#050816] px-6 py-24 sm:px-10 lg:px-20">
            <div className="mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5 }}
                    className="max-w-2xl"
                >
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
                        Toolkit
                    </p>
                    <h2 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
                        Core stack & frameworks
                    </h2>
                    <p className="mt-4 text-lg text-gray-300">
                        A curated set of tools I use to build polished, scalable experiences.
                    </p>
                </motion.div>

                <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {skills.map((skill, index) => {
                        const Icon = skill.icon;

                        return (
                            <motion.div
                                key={skill.name}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.45, delay: index * 0.07 }}
                                whileHover={{ y: -8, scale: 1.02 }}
                                className="group rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl"
                            >
                                <div
                                    className={`inline-flex rounded-2xl bg-gradient-to-br ${skill.color} p-3 text-white shadow-lg`}
                                >
                                    <Icon className="h-7 w-7" />
                                </div>
                                <h3 className="mt-5 text-xl font-semibold text-white">{skill.name}</h3>
                                <p className="mt-3 text-sm leading-6 text-gray-300">
                                    {skill.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default Skills;