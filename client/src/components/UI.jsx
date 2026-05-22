export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md',
  block = false,
  disabled = false,
  loading = false,
  onClick,
  className = '',
  ...props 
}) => {
  const baseClass = 'btn';
  const variantClass = `btn-${variant}`;
  const sizeClass = size !== 'md' ? `btn-${size}` : '';
  const blockClass = block ? 'btn-block' : '';
  const loadingClass = loading ? 'loading' : '';
  
  const classes = `${baseClass} ${variantClass} ${sizeClass} ${blockClass} ${loadingClass} ${className}`.trim();

  return (
    <button 
      className={classes}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export const Card = ({ children, className = '', ...props }) => {
  const classes = `card ${className}`.trim();
  return <div className={classes} {...props}>{children}</div>;
};

export const CardHeader = ({ children, className = '', ...props }) => (
  <div className={`card-header ${className}`} {...props}>{children}</div>
);

export const CardBody = ({ children, className = '', ...props }) => (
  <div className={`card-body ${className}`} {...props}>{children}</div>
);

export const CardFooter = ({ children, className = '', ...props }) => (
  <div className={`card-footer ${className}`} {...props}>{children}</div>
);

export const Alert = ({ children, type = 'info', title, className = '', ...props }) => {
  const classes = `alert alert-${type} ${className}`.trim();
  return (
    <div className={classes} {...props}>
      {title && <div className="alert-title">{title}</div>}
      {children}
    </div>
  );
};

export const Badge = ({ children, variant = 'primary', className = '', ...props }) => {
  const classes = `badge badge-${variant} ${className}`.trim();
  return <span className={classes} {...props}>{children}</span>;
};
