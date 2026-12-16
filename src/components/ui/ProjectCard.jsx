import { useState } from 'react';
import { HiExternalLink, HiGlobeAlt } from 'react-icons/hi';
import { FaGithub } from 'react-icons/fa';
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

  const card = (
    <article className="glass-card overflow-hidden group h-full flex flex-col hover:border-primary/30 transition-all duration-300">
      <div className="relative overflow-hidden h-48 bg-surface">
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={`${project.title} live website preview`}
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
          className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity pointer-events-none"
          aria-hidden="true"
        />
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-text/60 text-sm leading-relaxed mb-4 flex-1">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-5">
          {project.tech.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>

        <div className="flex flex-wrap gap-2.5 mt-auto">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors whitespace-nowrap"
          >
            <HiExternalLink size={16} aria-hidden="true" />
            Live Demo
          </a>
          {project.mainUrl && (
            <a
              href={project.mainUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-white text-sm font-medium hover:opacity-95 shadow-xs transition-opacity whitespace-nowrap"
            >
              <HiGlobeAlt size={16} aria-hidden="true" />
              Main Version
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg glass text-sm font-medium hover:bg-primary/10 hover:text-primary transition-colors whitespace-nowrap"
          >
            <FaGithub size={16} aria-hidden="true" />
            GitHub
          </a>
        </div>
      </div>
    </article>
  );

  if (!animated) return card;

  return <AnimatedCard delay={index * 0.08}>{card}</AnimatedCard>;
}
