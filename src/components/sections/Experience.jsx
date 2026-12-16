import { HiBriefcase, HiExternalLink } from 'react-icons/hi';
import { experience } from '../../data/site';
import { SectionHeading, SectionWrapper } from '../ui/SectionHeading';
import AnimatedCard from '../ui/AnimatedCard';

export default function Experience() {
  return (
    <SectionWrapper
      id="experience"
      className="bg-white/[0.02] backdrop-blur-md border-y border-white/[0.06]"
    >
      <SectionHeading
        title="Professional Experience"
        subtitle="Work experience across web development, data management, and operations."
      />

      <div className="relative max-w-2xl mx-auto w-full min-w-0">
        {/* Timeline vertical line positioned behind timeline medallions */}
        <div
          className="absolute left-4 sm:left-5 -translate-x-1/2 top-2 bottom-2 w-px z-0 bg-gradient-to-b from-primary via-secondary to-accent"
          aria-hidden="true"
        />

        <div className="relative z-10 space-y-6 sm:space-y-8">
          {experience.map((item, index) => (
            <AnimatedCard key={`${item.title}-${item.company}`} delay={index * 0.12}>
              <div className="relative flex items-start gap-3 sm:gap-5 w-full min-w-0">
                {/* Opaque medallion so vertical line never shows through the icon */}
                <div
                  className="relative z-10 shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#090d0a] flex items-center justify-center border-2 border-primary shadow-[0_0_16px_rgba(157,185,22,0.22)] mt-1"
                  aria-hidden="true"
                >
                  <HiBriefcase className="text-primary" size={15} />
                </div>

                {/* Card — constrained with min-w-0 overflow-hidden so it never exceeds narrow viewports */}
                <article className="flex-1 min-w-0 w-full max-w-full overflow-hidden glass-card p-4 sm:p-5 md:p-6 hover:border-primary/30 transition-colors">
                  <time className="text-accent text-xs font-semibold uppercase tracking-wide block">
                    {item.period}
                  </time>
                  <h3 className="text-base md:text-lg font-bold mt-1 mb-0.5 break-words">
                    {item.title}
                  </h3>
                  <p className="text-primary text-sm font-medium mb-3 break-words">
                    {item.company}
                  </p>
                  <ul className="space-y-1.5">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="text-text/60 text-sm leading-relaxed flex gap-2">
                        <span className="text-accent shrink-0 mt-0.5" aria-hidden="true">•</span>
                        <span className="min-w-0 break-words">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  {item.websiteUrl && (
                    <div className="mt-4 pt-3 border-t border-text/10">
                      <a
                        href={item.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 min-h-[44px] max-w-full px-3.5 py-2 rounded-lg bg-primary/10 text-primary text-xs font-semibold hover:bg-primary/20 border border-primary/20 transition-colors [overflow-wrap:anywhere]"
                      >
                        <HiExternalLink size={14} className="shrink-0" aria-hidden="true" />
                        <span>{item.websiteLabel || 'Visit Website'}</span>
                      </a>
                    </div>
                  )}
                </article>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
