import { Link } from 'react-router-dom';

// `to` = in-app route (client-side navigation), `href` = anchor / external link.
export default function Button({ to, href, variant = 'ghost', icon, iconLeft, className = '', children, ...props }) {
  const cls = `btn ${variant === 'primary' ? 'p' : ''} ${className}`;
  const inner = <>{iconLeft}{children}{icon}</>;
  if (to) return <Link className={cls} to={to} {...props}>{inner}</Link>;
  if (href) return <a className={cls} href={href} {...props}>{inner}</a>;
  return <button className={cls} {...props}>{inner}</button>;
}
