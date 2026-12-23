import { useState } from "react";
import classes from "./Header.module.css";
import { Modal } from "../Modal/Modal.jsx";
import { Button } from "../Button/Button.jsx";
import { navigationLinks } from "../shared/constants.js";

export const Header = () => {
  const [open, setOpen] = useState(false);

  const openModal = () => {
    setOpen(true);
  };

  const closeModal = () => {
    setOpen(false);
  };

  const contacts = [
    { short: "TG", text: "@rdr2_fan", href: "#" },
    { short: "DC", text: "RDR2 Fans", href: "#" },
    { short: "@", text: "hello@rdr2-fan.ru", href: "#" },
  ];

  return (
    <header className={classes.header}>
      <div className={classes.header__inner}>
        <a href="#" className={classes.header__logo}>
          RDR<span>II</span>
        </a>

        <nav className={classes.header__nav}>
          {navigationLinks.map((link) => (
            <a
              className={classes.header__link}
              key={link.href}
              href={link.href}
            >
              {link.text}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className={classes.header__cta}
          onClick={openModal}
        >
          Играть
        </button>
      </div>

      <Modal isOpen={open} title="Red Dead Redemption II" onClose={closeModal}>
        <div className={classes.contact}>
          <p className={classes.contact__lead}>
            Есть вопрос или хотите присоединиться к банде? Оставьте весточку, и
            мы ответим, как только вернёмся с дела.
          </p>

          <form
            className={classes.contact__form}
            onSubmit={(e) => e.preventDefault()}
          >
            <label className={classes.contact__field}>
              <span className={classes.contact__label}>Имя</span>
              <input
                className={classes.contact__input}
                type="text"
                placeholder="Артур Морган"
              />
            </label>

            <label className={classes.contact__field}>
              <span className={classes.contact__label}>Почта</span>
              <input
                className={classes.contact__input}
                type="email"
                placeholder="arthur@van-der-linde.com"
              />
            </label>

            <label className={classes.contact__field}>
              <span className={classes.contact__label}>Сообщение</span>
              <textarea
                className={classes.contact__textarea}
                placeholder="Расскажите, что у вас на уме..."
              ></textarea>
            </label>

            <div className={classes.contact__submit}>
              <Button type="submit">Отправить</Button>
            </div>
          </form>

          <div className={classes.contact__divider}>
            <span></span>
            <i>★</i>
            <span></span>
          </div>

          <div className={classes.contact__links}>
            {contacts.map((contact) => (
              <a
                className={classes.contact__link}
                key={contact.text}
                href={contact.href}
              >
                <b>{contact.short}</b>
                {contact.text}
              </a>
            ))}
          </div>
        </div>
      </Modal>
    </header>
  );
};
