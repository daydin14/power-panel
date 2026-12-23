import { Link } from 'react-router-dom';

export interface Crumb {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="breadcrumbs text-sm" aria-label="Breadcrumb">
      <ul>
        {items.map((item) => (
          <li key={`${item.to ?? ''}-${item.label}`}>
            {item.to ? <Link to={item.to}>{item.label}</Link> : <span>{item.label}</span>}
          </li>
        ))}
      </ul>
    </nav>
  );
}
