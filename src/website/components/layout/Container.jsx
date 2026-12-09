export default function Container({ children, className = '', ...props }) {
  return <div className={`w mx-auto w-full max-w-[1160px] px-6 ${className}`} {...props}>{children}</div>;
}
