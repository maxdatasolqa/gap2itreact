import type { Resource } from '../types/Resource';

type ResourceCardProps = {
  resource: Resource;
};

export default function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <a
      href={resource.href}
      className="card-surface resource-card"
      download
    >
      <div className="resource-card-content">
        <h3 className="resource-card-title">
          {resource.title}
        </h3>

        <p className="resource-card-description">
          {resource.description}
        </p>

        <span className="resource-card-action">
          Download {resource.format} →
        </span>
      </div>
    </a>
  );
}