import classes from "./Header.module.css";
import {navigationLinks} from '../shared/constants.js'

 export const Header = () => {
  

  return (
    <header className={classes.header}>
      <div className={classes.header__inner}>
        <a href="#" className={classes.header__logo}>
          RDR<span>II</span>
        </a>

        <nav className={classes.header__nav}>
          {
          navigationLinks.map((link) => (
            <a 
                className={classes.header__link}
                key={link.href}
                href={link.href} 
            >
                {link.text}
            </a>
          ))}
        </nav>

        <a href="#play" className={classes.header__cta}>
          Играть
        </a>
      </div>
    </header>
  );
};


