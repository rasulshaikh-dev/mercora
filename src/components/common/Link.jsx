import { useRouter } from '../../routes/RouterContext.jsx';

export function Link({ to, children, className = '', onClick, ariaLabel, ...rest }) {
  const { navigate } = useRouter();

  const handleClick = (event) => {
    if (onClick) {
      onClick(event);
    }
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey
    ) {
      return;
    }
    event.preventDefault();
    navigate(to);
  };

  return (
    <a
      href={to}
      className={className}
      onClick={handleClick}
      aria-label={ariaLabel}
      {...rest}
    >
      {children}
    </a>
  );
}
