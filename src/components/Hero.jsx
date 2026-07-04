import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import Particles from "react-tsparticles";

function Hero() {
    const highlights = ["AI Products", "Full Stack", "Cloud & DevOps"];

    return (
        <section className="relative min-h-screen overflow-hidden bg-[#050816] px-6 py-20 text-white sm:px-10 lg:px-20">
            <Particles
                className="absolute inset-0 -z-10"
                options={{
                    background: { color: { value: "#050816" } },
                    fpsLimit: 120,
                    particles: {
                        color: { value: "#3b82f6" },
                        links: {
                            color: "#3b82f6",
                            distance: 150,
                            enable: true,
                            opacity: 0.2,
                            width: 1,
                        },
                        move: {
                            enable: true,
                            speed: 1.4,
                        },
                        number: { value: 60 },
                        opacity: { value: 0.3 },
                        size: { value: { min: 1, max: 4 } },
                    },
                }}
            />

            <div className="absolute left-10 top-20 h-72 w-72 rounded-full bg-blue-500/20 blur-[140px]" />
            <div className="absolute bottom-10 right-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-[180px]" />

            <div className="relative z-10 mx-auto grid min-h-[80vh] w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-2xl"
                >
                    <motion.div
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="inline-flex items-center rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm font-medium uppercase tracking-[0.25em] text-blue-200"
                    >
                        AI • Web • Cloud
                    </motion.div>

                    <h1 className="mt-8 text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl xl:text-8xl">
                        Building
                        <span className="text-blue-400"> bright ideas</span>
                        <br />
                        into digital products.
                    </h1>

                    <p className="mt-8 max-w-xl text-lg leading-8 text-gray-300 sm:text-xl">
                        I create scalable systems, thoughtful AI experiences, and polished
                        web products that turn complex ideas into real-world impact.
                    </p>

                    <div className="mt-10 flex flex-wrap gap-4">
                        <motion.a
                            whileHover={{ scale: 1.04, y: -2 }}
                            href="#projects"
                            className="flex items-center gap-2 rounded-2xl bg-blue-500 px-7 py-4 font-semibold shadow-lg shadow-blue-500/30 transition"
                        >
                            Explore Work
                            <ArrowRight size={18} />
                        </motion.a>

                        <motion.button
                            whileHover={{ scale: 1.04, y: -2 }}
                            onClick={() => window.open("/Resume_latest.pdf")}
                            className="flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-7 py-4 font-semibold backdrop-blur-xl transition hover:bg-white/15"
                        >
                            <Download size={18} />
                            Resume
                        </motion.button>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3">
                        {highlights.map((item) => (
                            <span
                                key={item}
                                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300"
                            >
                                {item}
                            </span>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.85, delay: 0.1 }}
                    className="relative flex justify-center lg:justify-end"
                >
                    <div className="relative w-full max-w-[450px] overflow-hidden rounded-[32px] border border-white/10 bg-white/10 p-8 shadow-[0_0_80px_rgba(59,130,246,0.18)] backdrop-blur-2xl">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-transparent to-cyan-400/10" />

                        <motion.div
                            animate={{ y: [0, -8, 0], rotate: [0, 0.6, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className="relative z-10"
                        >
                            <p className="text-sm uppercase tracking-[0.3em] text-blue-200/80">
                                Currently building
                            </p>
                            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
                                AI-powered products with a modern feel.
                            </h2>

                            <div className="mt-8 space-y-4">
                                {[
                                    "Machine Learning Systems",
                                    "Full Stack Experiences",
                                    "Production-ready Cloud Apps",
                                ].map((item, index) => (
                                    <motion.div
                                        key={item}
                                        initial={{ opacity: 0, x: 16 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.2 + index * 0.1 }}
                                        className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-xl"
                                    >
                                        {item}
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

export default Hero;