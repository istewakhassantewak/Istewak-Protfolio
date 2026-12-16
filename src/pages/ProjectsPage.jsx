import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { HiArrowLeft, HiChevronRight } from 'react-icons/hi';
import { allProjects } from '../data/projects';
import { SectionHeading } from '../components/ui/SectionHeading';
import ProjectCard from '../components/ui/ProjectCard';
import ProjectFilters from '../components/projects/ProjectFilters';
import SeoHead from '../components/seo/SeoHead';
import { collectTechFilters, filterProjects } from '../utils/helpers';

const PROJECTS_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': 'https://istewak-protfolio.vercel.app/projects#collection',
      url: 'https://istewak-protfolio.vercel.app/projects',
      name: 'Projects | Istewak Hassan Tewak — React & MERN Portfolio',
      description: `Browse ${allProjects.length} React, Next.js, JavaScript, and MERN stack web applications built by Istewak Hassan Tewak.`,
      isPartOf: {
        '@id': 'https://istewak-protfolio.vercel.app/#website',
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://istewak-protfolio.vercel.app/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Projects',
          item: 'https://istewak-protfolio.vercel.app/projects',
        },
      ],
    },
  ],
};

export default function ProjectsPage() {
  const [search, setSearch] = useState('');
  const [techFilter, setTechFilter] = useState('all');

  const techOptions = useMemo(() => collectTechFilters(allProjects), []);
  const filteredProjects = useMemo(
    () => filterProjects(allProjects, search, techFilter),
    [search, techFilter]
  );

  return (
    <main className="pt-28 pb-20 min-h-dvh">
      <SeoHead
        title="Projects | Istewak Hassan Tewak — React & MERN Developer"
        description={`Browse ${allProjects.length} live web applications, React.js interfaces, and full-stack MERN projects by Istewak Hassan Tewak with source code and demos.`}
        path="/projects"
        jsonLd={PROJECTS_JSON_LD}
      />

      <div className="fluid-container">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-2 text-sm text-text/60">
            <li>
              <Link to="/" className="inline-flex items-center gap-1.5 min-h-[44px] hover:text-primary transition-colors">
                <HiArrowLeft size={14} aria-hidden="true" />
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <HiChevronRight size={14} className="text-text/40" />
            </li>
            <li aria-current="page" className="text-primary font-medium">
              Projects
            </li>
          </ol>
        </nav>

        <SectionHeading
          as="h1"
          title="All Projects"
          subtitle={`Browse ${allProjects.length} projects with live demos and GitHub repositories.`}
        />

        <ProjectFilters
          search={search}
          techFilter={techFilter}
          techOptions={techOptions}
          onSearchChange={setSearch}
          onTechFilterChange={setTechFilter}
          resultCount={filteredProjects.length}
        />

        {filteredProjects.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        ) : (
          <p className="text-center text-text/50 py-12">No projects match your search.</p>
        )}
      </div>
    </main>
  );
}
