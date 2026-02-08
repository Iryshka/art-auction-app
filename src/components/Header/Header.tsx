import HeaderStyles from '@/components/Header/HeaderStyles.module.scss';
import logo from '@/assets/images/logo.png';
import Burger from '@/components/Header/Burger/Burger.tsx';
import DesktopNav from '@/components/Header/DesktopNav/DesktopNav.tsx';
import MobileNav from '@/components/Header/MobileNav/MobileNav.tsx';
import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={HeaderStyles.header}>
      <Burger isOpen={isOpen} setIsOpen={setIsOpen} />
      <div className={HeaderStyles.logoWrapper}>
        <img className={HeaderStyles.logoImage} src={logo} alt="logo" />
      </div>
      <DesktopNav />
      <MobileNav isOpen={isOpen} setIsOpen={setIsOpen} />
    </div>
  );
}
