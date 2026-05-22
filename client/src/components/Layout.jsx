export const Container = ({ children, className = '', ...props }) => (
  <div className={`container ${className}`.trim()} {...props}>
    {children}
  </div>
);

export const ContainerSm = ({ children, className = '', ...props }) => (
  <div className={`container container-sm ${className}`.trim()} {...props}>
    {children}
  </div>
);

export const Flex = ({ 
  children, 
  direction = 'row',
  align = 'center',
  justify = 'flex-start',
  gap = 2,
  className = '', 
  ...props 
}) => {
  const directionClass = direction === 'column' ? 'flex-column' : '';
  const gapClass = `gap-${gap}`;
  
  let justifyClass = '';
  if (justify === 'center') justifyClass = 'justify-center';
  else if (justify === 'between') justifyClass = 'justify-between';
  
  let alignClass = '';
  if (align === 'center') alignClass = 'align-center';
  else if (align === 'start') alignClass = 'align-start';
  else if (align === 'end') alignClass = 'align-end';

  const classes = `flex ${directionClass} ${justifyClass} ${alignClass} ${gapClass} ${className}`.trim();

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

export const Grid = ({ 
  children, 
  columns = 3,
  gap = 3,
  className = '', 
  ...props 
}) => {
  const colClass = `grid-${columns}`;
  const gapClass = `gap-${gap}`;
  const classes = `grid ${colClass} ${gapClass} ${className}`.trim();

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

export const Navbar = ({ brand, children, className = '', ...props }) => (
  <nav className={`navbar ${className}`.trim()} {...props}>
    <div className="navbar-container">
      {brand && <div className="navbar-brand">{brand}</div>}
      {children}
    </div>
  </nav>
);

export const NavMenu = ({ children, className = '', ...props }) => (
  <ul className={`navbar-nav ${className}`.trim()} {...props}>
    {children}
  </ul>
);

export const NavItem = ({ href, active = false, children, ...props }) => (
  <li {...props}>
    <a href={href} className={active ? 'active' : ''}>
      {children}
    </a>
  </li>
);

export const PageHeader = ({ title, subtitle, className = '', ...props }) => (
  <div className={`page-header ${className}`.trim()} {...props}>
    {title && <h1>{title}</h1>}
    {subtitle && <p className="page-subtitle">{subtitle}</p>}
  </div>
);

export const Section = ({ children, title, className = '', ...props }) => (
  <section className={`section ${className}`.trim()} {...props}>
    {title && <h2 className="section-title">{title}</h2>}
    {children}
  </section>
);

export const Divider = ({ className = '', ...props }) => (
  <div className={`divider ${className}`.trim()} {...props} />
);

export const ScrollIndicator = ({ className = '', ...props }) => (
  <div className={`scroll-indicator ${className}`.trim()} {...props} />
);

export const Dashboard = ({ sidebar, children, className = '', ...props }) => (
  <div className={`dashboard-container ${className}`.trim()} {...props}>
    <aside className="dashboard-sidebar">
      {sidebar}
    </aside>
    <main className="dashboard-content">
      {children}
    </main>
  </div>
);

export const SidebarMenu = ({ children, className = '', ...props }) => (
  <ul className={`sidebar-menu ${className}`.trim()} {...props}>
    {children}
  </ul>
);

export const SidebarMenuItem = ({ href, active = false, children, ...props }) => (
  <li {...props}>
    <a href={href} className={active ? 'active' : ''}>
      {children}
    </a>
  </li>
);

export const StatsGrid = ({ children, className = '', ...props }) => (
  <div className={`stats-grid ${className}`.trim()} {...props}>
    {children}
  </div>
);

export const Logo = ({ className = '', ...props }) => (
  <div className={`app-logo ${className}`.trim()} {...props}>
    <span className="logo-primary">Quiz</span>
    <span className="logo-accent">Forge</span>
  </div>
);

export const Header = ({ children, className = '', ...props }) => (
  <header className={`app-header ${className}`.trim()} {...props}>
    {children}
  </header>
);

export const Tagline = ({ children, className = '', ...props }) => (
  <p className={`app-tagline ${className}`.trim()} {...props}>
    {children}
  </p>
);
