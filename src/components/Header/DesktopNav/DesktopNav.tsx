import { NavLink } from 'react-router-dom';
import DesktopNavStyles from '@/components/Header/DesktopNav/DesktopNavStyles.module.scss';

export default function DesktopNav() {
  return (
    <div className={DesktopNavStyles.navWrapper}>
      <nav className={DesktopNavStyles.nav}>
        <ul className={DesktopNavStyles.navList}>
          <li className={DesktopNavStyles.navItem}>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? `${DesktopNavStyles.navLink} ${DesktopNavStyles.active}`
                  : DesktopNavStyles.navLink
              }
            >
              Home
            </NavLink>
          </li>
          <li className={DesktopNavStyles.navItem}>
            <NavLink
              to="/auction"
              className={({ isActive }) =>
                isActive
                  ? `${DesktopNavStyles.navLink} ${DesktopNavStyles.active}`
                  : DesktopNavStyles.navLink
              }
            >
              Auction
            </NavLink>
          </li>

          <li className={DesktopNavStyles.navItem}>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? `${DesktopNavStyles.navLink} ${DesktopNavStyles.active}`
                  : DesktopNavStyles.navLink
              }
            >
              About
            </NavLink>
          </li>

          <li className={DesktopNavStyles.navItem}>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive
                  ? `${DesktopNavStyles.navLink} ${DesktopNavStyles.active}`
                  : DesktopNavStyles.navLink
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
