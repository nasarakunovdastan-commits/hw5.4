import { useState } from "react";
import classes from "./Header.module.css";
import { Modal } from "../Modal/Modal.jsx";
import { Button } from "../Button/Button.jsx";
import { navigationLinks } from "../shared/constants.js";
import { ModalForm } from "../ModalForm/ModalForm.jsx";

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
    { short: "@", text: "hello@gmail.com", href: "#" },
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
        <ModalForm />
      </Modal>
    </header>
  );
};
