import useReveal from '../../hooks/useReveal';

export default function RevealAnimation({ as: Tag = 'div', className = '', children, ...props }) {
  const [ref, on] = useReveal();
  return <Tag ref={ref} className={`rv ${on ? 'on' : ''} ${className}`} {...props}>{children}</Tag>;
}
