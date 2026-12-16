import { motion } from 'framer-motion';
import { HiDownload, HiMail, HiCode } from 'react-icons/hi';
import { floatingTechIcons, siteMeta } from '../../data/site';
import TechIcon from '../ui/TechIcon';
import Button from '../ui/Button';
import { useSectionNavigation } from '../../hooks/useSectionNavigation';

const FLOAT_POSITIONS = [
  { top: '15%', left: '8%' },
  { top: '25%', right: '10%' },
  { top: '60%', left: '5%' },
  { top: '70%', right: '8%' },
  { top: '40%', left: '15%' },
  { top: '50%', right: '15%' },
];

export default function Hero() {
  const { goToSection } = useSectionNavigation();

  return (
    <section
      id="home"
      className="hero-section relative min-h-[100svh] min-h-dvh flex items-center pt-24 pb-14 sm:pb-16 overflow-hidden scroll-mt-20"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 -left-32 w-72 h-72 sm:w-96 sm:h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-72 h-72 sm:w-96 sm:h-96 bg-secondary/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(600px,95vw)] h-[min(600px,95vw)] bg-accent/10 rounded-full blur-3xl" />

        {floatingTechIcons.map((item, index) => (
          <motion.div
            key={item.icon}
            className="absolute hidden md:block"
            style={FLOAT_POSITIONS[index]}
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4 + index, repeat: Infinity, delay: item.delay }}
          >
            <div className="p-3 glass rounded-xl">
              <TechIcon name={item.icon} size={28} />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="fluid-container grid lg:grid-cols-2 gap-10 lg:gap-16 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="min-w-0"
        >
          <p className="text-accent font-medium mb-3 sm:mb-4 text-sm sm:text-base">
            Welcome to my portfolio
          </p>

          <h1 className="text-fluid-hero font-bold mb-4">
            Hi, I&apos;m <span className="gradient-text">{siteMeta.name}</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-primary font-semibold mb-5 sm:mb-6">
            {siteMeta.title}
          </p>

          <p className="text-text/75 text-base md:text-lg leading-relaxed mb-7 sm:mb-8 max-w-[60ch]">
            Software Engineering graduate in Daffodil International University, skilled in React.js,
            JavaScript, Tailwind CSS, and the MERN stack. I build responsive web applications with
            clean UI and reliable performance.
          </p>

          <div className="flex flex-wrap gap-3 md:gap-4">
            <Button href="/resume.pdf" variant="primary" download>
              <HiDownload size={18} aria-hidden="true" />
              Download Resume
            </Button>
            <Button
              variant="secondary"
              onClick={() => goToSection('contact')}
            >
              <HiMail size={18} aria-hidden="true" />
              Contact Me
            </Button>
            <Button href="/projects" variant="outline">
              <HiCode size={18} aria-hidden="true" />
              View Projects
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex justify-center lg:justify-end"
        >
          <div className="relative max-w-full">
            <div
              className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-accent rounded-full blur-2xl opacity-30 scale-110"
              aria-hidden="true"
            />
            <div className="relative gradient-border">
              <div className="relative w-52 h-52 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden glass p-2">
                <img
                  src="/istee.png"
                  alt="Istewak Hassan Tewak, Software Engineer and React Developer"
                  width={384}
                  height={384}
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>
            <p className="absolute -bottom-3 right-0 sm:-bottom-4 sm:-right-4 glass px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap">
              <span className="text-accent" aria-hidden="true">●</span> Available for work
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
