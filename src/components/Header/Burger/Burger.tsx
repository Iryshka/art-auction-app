import BurgerStyles from '@/components/Header/Burger/BurgerStyles.module.scss';

export default function Burger({ isOpen, setIsOpen }) {
  return (
    <div className={BurgerStyles.burger}>
      <button onClick={() => setIsOpen(!isOpen)} className={BurgerStyles.burgerButton}>
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  );
}
