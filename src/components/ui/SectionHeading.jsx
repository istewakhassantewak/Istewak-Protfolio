import { motion } from 'framer-motion';
import { fadeUp } from '../../constants/animations';

export function SectionHeading({ title, subtitle, as = 'h2', className = '' }) {
  const HeadingTag = as;

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeUp}
      className={`text-center mb-12 md:mb-16 ${className}`}
    >
      <HeadingTag className="text-fluid-section font-bold mb-4">
        <span className="gradient-text">{title}</span>
      </HeadingTag>
      {subtitle && (
        <p className="text-text/75 max-w-[65ch] mx-auto text-base md:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

export function SectionWrapper({ id, children, className = '' }) {
  return (
    <section id={id} className={`py-16 sm:py-20 md:py-28 scroll-mt-20 md:scroll-mt-24 ${className}`}>
      <div className="fluid-container">{children}</div>
    </section>
  );
}
