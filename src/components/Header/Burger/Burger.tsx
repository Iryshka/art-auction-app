import BurgerStyles from '@/components/Header/Burger/BurgerStyles.module.scss';

export default function Burger() {
  return (
    <div className={BurgerStyles.burger}>
      <button className={BurgerStyles.burgerButton}>
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  );
}
