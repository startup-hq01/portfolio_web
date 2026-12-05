import type { Project } from '@/content/types';

// Cover image, or a navy tile with the project's logo when there is no cover yet.
export function ProjectMedia({ project }: { project: Project }) {
  const image = project.cover ?? project.gallery[0];
  if (image?.url) {
    return (
      <div className="work-media">
        <img src={image.url} alt={image.alt || project.title} loading="lazy" />
      </div>
    );
  }

  return (
    <div className="work-media">
      <div className="logo-tile">
        {project.logo?.url ? (
          <img className="logo-tile-img" src={project.logo.url} alt={project.logo.alt || `${project.title} logo`} />
        ) : (
          <span className="logo-tile-name">{project.title}</span>
        )}
        <span className="logo-tile-type">{project.type}</span>
      </div>
    </div>
  );
}
