import HeaderStyles from '@/components/Header/HeaderStyles.module.scss';
import logo from '@/assets/images/logo.png';
import Burger from '@/components/Header/Burger/Burger.tsx';

export default function Header() {
  return (
    <div className={HeaderStyles.header}>
      <div className={HeaderStyles.logoWrapper}>
        <img className={HeaderStyles.logoImage} src={logo} alt="logo" />
      </div>
      <Burger />
    </div>
  );
}
