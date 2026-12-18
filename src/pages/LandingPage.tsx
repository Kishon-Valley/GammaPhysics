import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Book, Brain, Microscope } from 'lucide-react';
import { topics } from '../data/topics';

// Fixed (not random) positions, so the prerendered HTML and the browser render match.
const ATOMS = [
  { left: 4, top: 8, scale: 0.9 },
  { left: 72, top: 4, scale: 1.2 },
  { left: 30, top: 60, scale: 0.7 },
  { left: 84, top: 52, scale: 1.0 },
  { left: 52, top: 22, scale: 0.6 },
  { left: 12, top: 78, scale: 1.1 },
  { left: 62, top: 76, scale: 0.8 },
  { left: 40, top: 2, scale: 0.75 },
];

const AtomBackground = () => {
  return (
    <div className="overflow-hidden absolute inset-0 pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-blue-900" />
      {ATOMS.map((atom, i) => (
        <div key={i} className="absolute" style={{
          left: `${atom.left}%`,
          top: `${atom.top}%`,
          opacity: 0.2,
          transform: `scale(${atom.scale})`,
        }}>
          {/* Atom with nucleus and orbiting electrons */}
          <div className="relative w-40 h-40">
            {/* Nucleus */}
            <motion.div 
              className="absolute top-1/2 left-1/2 w-6 h-6 -ml-3 -mt-3 bg-gradient-to-br from-red-500 to-orange-500 rounded-full shadow-lg"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            
            {/* Electron orbits - using multiple orbits at different angles */}
            {/* Orbit 1 */}
            <motion.div 
              className="absolute top-1/2 left-1/2 w-40 h-24 -ml-20 -mt-12 border border-gray-400 rounded-full opacity-40"
              animate={{ rotateY: 360, rotateX: 10 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            >
              <motion.div 
                className="absolute top-1/2 left-0 w-3 h-3 -mt-1.5 bg-blue-500 rounded-full shadow-md"
                animate={{ left: ['0%', '100%', '0%'] }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              />
              <motion.div 
                className="absolute top-1/2 right-0 w-3 h-3 -mt-1.5 bg-blue-500 rounded-full shadow-md"
                animate={{ right: ['0%', '100%', '0%'] }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>
            
            {/* Orbit 2 */}
            <motion.div 
              className="absolute top-1/2 left-1/2 w-36 h-36 -ml-18 -mt-18 border border-gray-400 rounded-full opacity-40"
              style={{ transform: "rotateX(60deg) rotateY(10deg)" }}
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            >
              <motion.div 
                className="absolute top-0 left-1/2 w-3 h-3 -ml-1.5 bg-blue-500 rounded-full shadow-md"
              />
              <motion.div 
                className="absolute bottom-0 left-1/2 w-3 h-3 -ml-1.5 bg-blue-500 rounded-full shadow-md"
              />
            </motion.div>
            
            {/* Orbit 3 */}
            <motion.div 
              className="absolute top-1/2 left-1/2 w-32 h-32 -ml-16 -mt-16 border border-gray-400 rounded-full opacity-40"
              style={{ transform: "rotateX(120deg) rotateY(20deg)" }}
              animate={{ rotate: -360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            >
              <motion.div 
                className="absolute top-0 left-1/2 w-3 h-3 -ml-1.5 bg-blue-500 rounded-full shadow-md"
              />
              <motion.div 
                className="absolute bottom-0 left-1/2 w-3 h-3 -ml-1.5 bg-blue-500 rounded-full shadow-md"
              />
            </motion.div>

            {/* Orbit 4 */}
            <motion.div 
              className="absolute top-1/2 left-1/2 w-28 h-28 -ml-14 -mt-14 border border-gray-400 rounded-full opacity-40"
              style={{ transform: "rotateX(30deg) rotateY(60deg)" }}
              animate={{ rotate: 360 }}
              transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
            >
              <motion.div 
                className="absolute top-0 left-1/2 w-3 h-3 -ml-1.5 bg-blue-500 rounded-full shadow-md"
              />
              <motion.div 
                className="absolute bottom-0 left-1/2 w-3 h-3 -ml-1.5 bg-blue-500 rounded-full shadow-md"
              />
            </motion.div>
          </div>
        </div>
      ))}
    </div>
  );
};

export function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      <div>
        {/* Hero Section (the atom background stays inside it, behind the text) */}
        <div className="overflow-hidden relative">
          <AtomBackground />
          <div className="relative px-4 py-24 mx-auto max-w-7xl sm:px-6 lg:px-8">
            <div className="text-center">
              {/* Plain elements (no fade-in): the prerendered HTML shows the hero before any JavaScript loads. */}
              <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl">
                <span className="block text-gray-900">Master Physics</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                  Interactive & Free
                </span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-xl text-gray-600">
                Explore physics through interactive simulations, comprehensive notes, and real-world applications.
              </p>
              <div className="flex flex-wrap gap-4 justify-center mt-10">
                <Link
                  to="/concepts"
                  className="flex items-center px-8 py-3 text-white bg-blue-600 rounded-full transition-colors hover:bg-blue-700"
                >
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
                </Link>
                <Link
                  to="/ap-physics-1"
                  className="px-8 py-3 text-blue-600 bg-white rounded-full border-2 border-blue-600 transition-colors hover:bg-blue-50"
                >
                  AP Physics Study Guides
                </Link>
                <Link
                  to="/simulations"
                  className="px-8 py-3 text-blue-600 bg-white rounded-full border-2 border-blue-600 transition-colors hover:bg-blue-50"
                >
                  Try Simulations
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="py-24 bg-white">
          <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
            <div className="mb-16 text-center">
              <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">Key Features</h2>
              <p className="mt-4 text-xl text-gray-800 font-medium">Everything you need to master physics concepts</p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {[
                {
                  icon: Book,
                  title: "Comprehensive Learning",
                  description: "Detailed notes and explanations for all major physics topics"
                },
                {
                  icon: Microscope,
                  title: "Interactive Simulations",
                  description: "Visualize complex concepts through our interactive simulations"
                },
                {
                  icon: Brain,
                  title: "AP Physics Study Guides",
                  description: "Every AP Physics 1 and 2 unit, with exam weightings, key ideas and linked notes"
                }
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="p-6 bg-white rounded-xl shadow-lg transition-shadow hover:shadow-xl"
                >
                  <feature.icon className="mb-4 w-12 h-12 text-blue-600" aria-hidden="true" />
                  <h3 className="mb-2 text-2xl font-extrabold text-gray-900">{feature.title}</h3>
                  <p className="text-gray-700 font-medium">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Popular Topics */}
        <div className="py-24 bg-gray-50">
          <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
            <div className="mb-16 text-center">
              <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">Popular Topics</h2>
              <p className="mt-4 text-xl text-gray-800 font-medium">Start learning from our most popular subjects</p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {topics.map((topic) => (
                <div key={topic.id}>
                  <Link to={topic.href}>
                    <div className="overflow-hidden bg-white rounded-xl shadow-lg transition-shadow hover:shadow-xl">
                      <img
                        src={topic.image}
                        alt=""
                        width={800}
                        height={384}
                        loading="lazy"
                        decoding="async"
                        className="object-cover w-full h-48"
                      />
                      <div className="p-6">
                        <h3 className="mb-2 text-2xl font-extrabold text-gray-900">{topic.title}</h3>
                        <p className="mb-4 text-gray-700 font-medium">{topic.description}</p>
                        <div className="flex items-center text-blue-700 font-semibold">
                          Learn More
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </Link>
                  <Link
                    to={topic.pathHref}
                    className="inline-flex items-center px-2 py-2 mt-2 font-semibold text-blue-700 hover:underline"
                  >
                    {topic.title} learning path
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div 
          className="relative bg-contain bg-no-repeat bg-center bg-black"
          style={{ backgroundImage: "url('/images/GammaphysicsLogo.jpg')" }}
        >
          <div className="absolute inset-0 bg-black opacity-70"></div>
          <div className="relative px-4 py-16 mx-auto max-w-7xl text-center sm:px-6 lg:px-8">
            <h2 className="mb-8 text-4xl font-extrabold text-white tracking-tight drop-shadow-sm">Ready to Start Learning?</h2>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <Link
                to="/concepts"
                className="px-8 py-3 text-blue-600 bg-white rounded-full transition-colors hover:bg-blue-50"
              >
                Start Learning
              </Link>
              <Link
                to="/contact"
                className="px-8 py-3 text-white bg-transparent rounded-full border-2 border-white transition-colors hover:bg-white/10"
              >
                Contact Us
              </Link>
              <div className="mt-6 md:mt-0 md:ml-6">
                <div className="flex items-center overflow-hidden border-2 border-gray-200 rounded-full">
                  <span className="px-4 py-2 text-sm font-semibold tracking-wider text-black uppercase bg-white">
                    built by
                  </span>
                  <a
                    href="https://lmtsoftware.gammaphysics.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 text-sm font-semibold tracking-wider text-white uppercase bg-pink-500 underline hover:bg-pink-600"
                  >
                    lmtsoftware
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}