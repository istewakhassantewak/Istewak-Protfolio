import { HiAcademicCap, HiBriefcase, HiExternalLink, HiLocationMarker } from 'react-icons/hi';
import { aboutSkills, stats, professionalSummary, contactInfo } from '../../data/site';
import { useInView, useCounter } from '../../hooks/useScrollProgress';
import { SectionHeading, SectionWrapper } from '../ui/SectionHeading';
import AnimatedCard from '../ui/AnimatedCard';
import Tag from '../ui/Tag';

function StatCard({ stat, index }) {
  const [ref, isInView] = useInView({ threshold: 0.3 });
  const hasCounter = typeof stat.value === 'number' && stat.value > 0;
  const count = useCounter(stat.value ?? 0, 1800, 0, isInView && hasCounter);

  return (
    <AnimatedCard delay={index * 0.1}>
      <div
        ref={ref}
        className="glass-card p-6 text-center hover:border-primary/30 transition-colors"
      >
        <p className="text-2xl md:text-3xl font-bold gradient-text mb-2">
          {hasCounter ? `${count}${stat.suffix ?? ''}` : stat.text}
        </p>
        <p className="text-text/60 text-sm">{stat.label}</p>
      </div>
    </AnimatedCard>
  );
}

export default function About() {
  return (
    <SectionWrapper id="about">
      <SectionHeading
        title="About Me"
        subtitle="Background in software engineering, web development, and operational coordination."
      />

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
        <AnimatedCard>
          <div className="glass-card p-6 md:p-8">
            <h3 className="text-2xl font-bold mb-4">Istewak Hassan Tewak</h3>
            <p className="text-text/70 leading-relaxed mb-6">{professionalSummary}</p>

            <div className="flex items-start gap-3 p-4 rounded-xl bg-primary/5 border border-primary/20 mb-5">
              <HiBriefcase className="text-primary mt-1 shrink-0" size={20} aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-0.5">
                  Current Role · August 2026 – Present
                </p>
                <p className="font-semibold text-text">Web Developer at Lake Valley Duplex &amp; Resort LTD.</p>
                <p className="text-text/70 text-sm mt-0.5">
                  Leading web development and maintenance for Lake Valley Flower City and digital initiatives across affiliated sister concerns.
                </p>
                <a
                  href="https://www.lakevalleyflowercity.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-3 min-h-[44px] max-w-full px-3.5 py-2 rounded-lg bg-primary text-slate-950 text-xs font-semibold hover:bg-accent transition-colors break-all sm:break-normal shadow-xs"
                >
                  <HiExternalLink size={14} className="shrink-0" aria-hidden="true" />
                  <span>Visit www.lakevalleyflowercity.com</span>
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 mb-4">
              <HiAcademicCap className="text-primary mt-1 shrink-0" size={20} aria-hidden="true" />
              <div className="min-w-0">
                <p className="font-semibold">
                  Bachelor of Science (B.Sc.) in Software Engineering (Major in Data Science)
                </p>
                <p className="text-text/60 text-sm">Daffodil International University</p>
                <p className="text-accent text-sm">Graduated: June 2026 · CGPA 3.77</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <HiLocationMarker className="text-primary mt-1 shrink-0" size={20} aria-hidden="true" />
              <div className="min-w-0">
                <p className="font-semibold">Location</p>
                <p className="text-text/60 text-sm">{contactInfo.location}</p>
              </div>
            </div>
          </div>
        </AnimatedCard>

        <div className="space-y-8 min-w-0">
          <AnimatedCard delay={0.1}>
            <div className="glass-card p-6 md:p-8">
              <h3 className="text-xl font-bold mb-4">Skills & Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {aboutSkills.map((skill) => (
                  <Tag key={skill}>{skill}</Tag>
                ))}
              </div>
            </div>
          </AnimatedCard>

          <div className="stats-grid grid grid-cols-1 gap-4">
            {stats.map((stat, index) => (
              <StatCard key={stat.label} stat={stat} index={index} />
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
