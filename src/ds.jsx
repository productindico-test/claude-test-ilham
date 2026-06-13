/* Design system component implementations based on Engage CSS classes */

export function Button({
  variant = 'contained',
  color = 'primary',
  size = 'md',
  disabled = false,
  startIcon,
  endIcon,
  className = '',
  onClick,
  children,
  ...rest
}) {
  const cls = ['eng-btn', `eng-btn--${variant}`, `eng-btn--${color}`, `eng-btn--${size}`,
    disabled ? 'eng-btn--disabled' : '', className].filter(Boolean).join(' ');
  return (
    <button className={cls} disabled={disabled} onClick={onClick} {...rest}>
      {startIcon}
      {children}
      {endIcon}
    </button>
  );
}

export function IconButton({ size = 'md', color, 'aria-label': ariaLabel, onClick, children, ...rest }) {
  const cls = ['eng-iconbtn', `eng-iconbtn--${size}`, color ? `eng-iconbtn--${color}` : ''].filter(Boolean).join(' ');
  return (
    <button className={cls} aria-label={ariaLabel} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}

export function Card({ title, subheader, action, children }) {
  return (
    <div className="eng-card">
      {(title || action) && (
        <div className="eng-card__header">
          <div>
            {title && <h6 className="eng-card__title">{title}</h6>}
            {subheader && <p className="eng-card__subheader">{subheader}</p>}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div className="eng-card__body">{children}</div>
    </div>
  );
}

export function Label({ color = 'default', variant = 'soft', startIcon, children }) {
  const cls = `eng-label eng-label--${variant} eng-label--${color}`;
  return (
    <span className={cls}>
      {startIcon}
      {children}
    </span>
  );
}

export function Avatar({ name, size = 'md', status }) {
  const initials = name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
  return (
    <span className={`eng-avatar eng-avatar--${size}`} aria-label={name}>
      {initials}
      {status && <span className={`eng-avatar__dot eng-avatar__dot--${status}`} />}
    </span>
  );
}
