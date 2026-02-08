import MobileNavStyles from '@/components/Header/MobileNav/MobileNavStyles.module.scss';
import { NavLink } from 'react-router-dom';

export default function MobileNav({ isOpen }) {
  // if (!isOpen) return null;

  return (
    <div
      className={
        isOpen
          ? `${MobileNavStyles.navWrapper} ${MobileNavStyles.open}`
          : MobileNavStyles.navWrapper
      }
    >
      <nav className={MobileNavStyles.nav}>
        <ul className={MobileNavStyles.navList}>
          <li className={MobileNavStyles.navItem}>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? `${MobileNavStyles.navLink} ${MobileNavStyles.active}`
                  : MobileNavStyles.navLink
              }
            >
              Home
            </NavLink>
          </li>
          <li className={MobileNavStyles.navItem}>
            <NavLink
              to="/auction"
              className={({ isActive }) =>
                isActive
                  ? `${MobileNavStyles.navLink} ${MobileNavStyles.active}`
                  : MobileNavStyles.navLink
              }
            >
              Auction
            </NavLink>
          </li>

          <li className={MobileNavStyles.navItem}>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? `${MobileNavStyles.navLink} ${MobileNavStyles.active}`
                  : MobileNavStyles.navLink
              }
            >
              About
            </NavLink>
          </li>

          <li className={MobileNavStyles.navItem}>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive
                  ? `${MobileNavStyles.navLink} ${MobileNavStyles.active}`
                  : MobileNavStyles.navLink
              }
            >
              Contact
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
}
