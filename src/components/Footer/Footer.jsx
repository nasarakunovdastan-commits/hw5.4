import classes from "./Footer.module.css";


export const Footer = () => {


  const sections = [
    { text: "Сюжет", href: "#story" },
    { text: "Персонажи", href: "#characters" },
    { text: "Мир", href: "#world" },
    { text: "Галерея", href: "#gallery" },
  ];

  const gang = [
    { text: "Артур Морган", href: "#" },
    { text: "Датч ван дер Линде", href: "#" },
    { text: "Джон Марстон", href: "#" },
    { text: "Сэди Адлер", href: "#" },
  ];

  const socials = [
    { text: "YT", label: "YouTube", href: "#" },
    { text: "TG", label: "Telegram", href: "#" },
    { text: "DC", label: "Discord", href: "#" },
    { text: "VK", label: "VK", href: "#" },
  ];

  return (
    <footer className={classes.footer}>
      <div className={classes.footer__inner}>
        <div className={classes.footer__top}>
          <div className={classes.footer__brand}>
            <a href="#" className={classes.footer__logo}>
              RDR<span>II</span>
            </a>
            <p className={classes.footer__about}>
              Фан-страница по мотивам Red Dead Redemption II. Закон наступает на
              пятки, а дорога на Запад ещё не кончилась.
            </p>
          </div>

          <nav className={classes.footer__col}>
            <h4>Разделы</h4>
            {sections.map((link) => (
              <a key={link.href} href={link.href}>
                {link.text}
              </a>
            ))}
          </nav>

          <nav className={classes.footer__col}>
            <h4>Банда</h4>
            {gang.map((person) => (
              <a key={person.text} href={person.href}>
                {person.text}
              </a>
            ))}
          </nav>

          <div className={classes.footer__col}>
            <h4>Мы в сети</h4>
            <div className={classes.footer__socials}>
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                >
                  {social.text}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className={classes.footer__divider}>
          <span></span>
          <i>★</i>
          <span></span>
        </div>

        <div className={classes.footer__bottom}>
          <p>© 1899–2026 Неофициальный фан-проект</p>
          <p>Red Dead Redemption II принадлежит Rockstar Games</p>
        </div>
      </div>
    </footer>
  );
};