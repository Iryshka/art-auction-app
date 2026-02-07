import HeaderStyles from '@/components/Header/HeaderStyles.module.scss';
import logo from '@/assets/images/logo.png';
import Burger from '@/components/Header/Burger/Burger.tsx';
import DesktopNav from '@/components/Header/DesktopNav/DesktopNav.tsx';

export default function Header() {
  return (
    <div className={HeaderStyles.header}>
      <Burger />
      <div className={HeaderStyles.logoWrapper}>
        <img className={HeaderStyles.logoImage} src={logo} alt="logo" />
      </div>
      <DesktopNav />
    </div>
  );
}
