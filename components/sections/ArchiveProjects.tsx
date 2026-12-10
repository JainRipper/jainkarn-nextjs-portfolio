"use client";

import { useState, useSyncExternalStore } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { Project } from "@/types";
import { ProjectCard } from "@/components/ui/ProjectCard";

const INITIAL_ROWS = 2;
const ROWS_PER_PAGE = 2;
const MOBILE_QUERY = "(max-width: 767px)";

function subscribeToMobileQuery(onChange: () => void) {
  const query = window.matchMedia(MOBILE_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getMobileSnapshot() {
  return window.matchMedia(MOBILE_QUERY).matches;
}

function getServerMobileSnapshot() {
  return false;
}

export function ArchiveProjects({ projects }: { projects: Project[] }) {
  const [visibleRows, setVisibleRows] = useState(INITIAL_ROWS);
  const isMobile = useSyncExternalStore(
    subscribeToMobileQuery,
    getMobileSnapshot,
    getServerMobileSnapshot,
  );
  const columns = isMobile ? 1 : 2;
  const visibleCount = Math.min(visibleRows * columns, projects.length);
  const hasMore = visibleCount < projects.length;

  const handleToggle = () => {
    setVisibleRows((currentRows) =>
      hasMore ? currentRows + ROWS_PER_PAGE : INITIAL_ROWS,
    );
  };

  return (
    <div className="archive-projects">
      <div className="archive-projects-heading">
        <p className="section-label">Earlier work</p>
        <h3>Projects built before AI-assisted development</h3>
        <p>
          Original personal projects preserved from their source code and
          published as live demos.
        </p>
      </div>
      <div className="archive-project-grid" id="earlier-project-grid">
        {projects.slice(0, visibleCount).map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
      <div className="archive-project-actions">
        <p className="archive-project-status" aria-live="polite">
          Showing {visibleCount} of {projects.length} earlier projects
        </p>
        <button
          className="button"
          type="button"
          aria-controls="earlier-project-grid"
          aria-expanded={!hasMore}
          onClick={handleToggle}
        >
          {hasMore ? (
            <>
              Show more projects <ChevronDown aria-hidden="true" />
            </>
          ) : (
            <>
              Show less projects <ChevronUp aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
