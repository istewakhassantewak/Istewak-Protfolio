import { HiSearch } from 'react-icons/hi';

export default function ProjectFilters({
  search,
  techFilter,
  techOptions,
  onSearchChange,
  onTechFilterChange,
  resultCount,
}) {
  return (
    <div className="space-y-6 mb-8">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <HiSearch
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text/40"
            size={18}
            aria-hidden="true"
          />
          <input
            type="search"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search projects"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-text/15 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm text-text placeholder:text-text/45"
          />
        </div>
        <select
          value={techFilter}
          onChange={(e) => onTechFilterChange(e.target.value)}
          aria-label="Filter by technology"
          className="px-4 py-2.5 rounded-xl bg-white border border-text/15 focus:border-primary focus:outline-none text-sm text-text cursor-pointer min-w-[180px]"
        >
          {techOptions.map((tech) => (
            <option key={tech} value={tech} className="bg-white text-text">
              {tech === 'all' ? 'All Technologies' : tech}
            </option>
          ))}
        </select>
      </div>
      <p className="text-text/60 text-sm">
        {resultCount} project{resultCount !== 1 ? 's' : ''} found
      </p>
    </div>
  );
}
