import { useState } from 'react';
import { HiExternalLink, HiGlobeAlt } from 'react-icons/hi';
import { FaGithub } from 'react-icons/fa';
import { isSafeUrl } from '../../utils/helpers';
import { getProjectThumbnail, getProjectFallbackThumbnail } from '../../utils/projectImages';
import AnimatedCard from './AnimatedCard';
import Tag from './Tag';

export default function ProjectCard({ project, index = 0, animated = true }) {
  const [imgSrc, setImgSrc] = useState(() => getProjectThumbnail(project.liveUrl));
  const [fallbackTried, setFallbackTried] = useState(false);

  const handleImageError = () => {
    if (!fallbackTried) {
      const nextSrc = getProjectFallbackThumbnail(project.liveUrl, imgSrc);
      if (nextSrc) {
        setFallbackTried(true);
        setImgSrc(nextSrc);
        return;
      }
    }
    setImgSrc(null);
  };

  const displayHost = project.liveUrl?.replace(/^https?:\/\//, '').replace(/\/$/, '');
  const safeLiveUrl = isSafeUrl(project.liveUrl) ? project.liveUrl : null;
  const safeMainUrl = isSafeUrl(project.mainUrl) ? project.mainUrl : null;
  const safeGithubUrl = isSafeUrl(project.githubUrl) ? project.githubUrl : null;

  const card = (
    <article className="project-card-shell glass-card overflow-hidden group h-full flex flex-col hover:border-primary/30 transition-all duration-300">
      <div className="relative overflow-hidden aspect-[16/10] w-full bg-surface">
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={`${project.title} live website preview`}
            width={800}
            height={600}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={handleImageError}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 px-4 text-center">
            <HiGlobeAlt size={28} className="text-primary" aria-hidden="true" />
            <p className="text-sm font-semibold text-text">{project.title}</p>
            {displayHost && <p className="text-xs text-text/60 truncate max-w-full">{displayHost}</p>}
          </div>
        )}
        <div
          className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity pointer-events-none"
          aria-hidden="true"
        />
      </div>

      <div className="p-5 sm:p-6 flex flex-col flex-1 min-w-0">
        <h3 className="text-lg sm:text-xl font-bold mb-2 text-text break-words">
          {project.title}
        </h3>
        <p className="text-text/75 text-sm leading-relaxed mb-4 flex-1">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-5">
          {project.tech.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>

        <div className="project-card-actions flex flex-wrap gap-2.5 mt-auto">
          {safeLiveUrl && (
            <a
              href={safeLiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors whitespace-nowrap"
            >
              <HiExternalLink size={16} aria-hidden="true" />
              Live Demo
            </a>
          )}
          {safeMainUrl && (
            <a
              href={safeMainUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-gradient-to-r from-[#dce41e] via-[#9db916] to-[#669c23] text-slate-950 text-sm font-semibold hover:opacity-95 shadow-xs transition-opacity whitespace-nowrap"
            >
              <HiGlobeAlt size={16} aria-hidden="true" />
              Main Version
            </a>
          )}
          {safeGithubUrl && (
            <a
              href={safeGithubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg glass text-sm font-medium hover:bg-primary/10 hover:text-primary transition-colors whitespace-nowrap"
            >
              <FaGithub size={16} aria-hidden="true" />
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );

  if (!animated) return card;

  return <AnimatedCard delay={index * 0.08}>{card}</AnimatedCard>;
}
