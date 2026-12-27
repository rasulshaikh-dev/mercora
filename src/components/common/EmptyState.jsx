import { PackageIcon } from '../ui/Icons.jsx';

export function EmptyState({ icon, title, description, action }) {
  return (
    <div className="mercora-surface text-center p-5 my-4">
      <div className="d-inline-flex align-items-center justify-content-center mb-3 mercora-empty-icon">
        {icon || <PackageIcon size={26} />}
      </div>
      <h2 className="h5 fw-bold mb-2">{title}</h2>
      {description && (
        <p className="text-secondary mx-auto mb-4 mercora-measure-md">
          {description}
        </p>
      )}
      {action}
    </div>
  );
}
