import { Link } from 'react-router';
import DesktopNavStyles from '@/components/Header/DesktopNav/DesktopNavStyles.module.scss';

export default function DesktopNav() {
  return (
    <div className={DesktopNavStyles.navWrapper}>
      <nav className={DesktopNavStyles.nav}>
        <ul className={DesktopNavStyles.navList}>
          <li className={DesktopNavStyles.navItem}>
            <Link className={DesktopNavStyles.navLink} to="/auction">
              Auction
            </Link>
          </li>
          <li className={DesktopNavStyles.navItem}>
            <Link className={DesktopNavStyles.navLink} to="/about">
              About
            </Link>
          </li>
          <li className={DesktopNavStyles.navItem}>
            <Link className={DesktopNavStyles.navLink} to="/contact">
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
