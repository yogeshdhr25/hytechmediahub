/**
 * MobileMenu Component
 * From Uiverse.io by mymiamo
 * Glass-morphism mobile navigation with smooth animations
 */

import styles from './MobileMenu.module.css';

interface MenuItem {
  icon?: string;
  label: string;
  href?: string;
}

interface MobileMenuProps {
  items?: MenuItem[];
  activeItem?: string;
  onItemClick?: (label: string) => void;
}

export default function MobileMenu({
  items = [
    { icon: '🏠', label: 'Home', href: '#' },
    { icon: '📱', label: 'Services', href: '#services' },
    { icon: '👥', label: 'Team', href: '#team' },
    { icon: '📧', label: 'Contact', href: '#contact' },
  ],
  activeItem = 'Home',
  onItemClick
}: MobileMenuProps) {
  return (
    <nav className={styles['mobile-menu']}>
      {items.map((item) => (
        <a
          key={item.label}
          href={item.href || '#'}
          className={`${styles['menu-item']} ${activeItem === item.label ? styles['active'] : ''}`}
          onClick={(e) => {
            e.preventDefault();
            onItemClick?.(item.label);
          }}
        >
          {item.icon && <span className={styles['menu-icon']}>{item.icon}</span>}
          <span className={styles['menu-label']}>{item.label}</span>
        </a>
      ))}
    </nav>
  );
}
