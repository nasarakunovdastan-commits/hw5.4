import classes from '../ModalForm/ModalForm.module.css';
import {Button} from '../Button/Button.jsx'
import { useState } from 'react';

export const ModalForm = ({}) => {
    const [name, setName] = useState ("")
    const [nameError, setNameError]  = useState("")

    const [email, setEmail] = useState ("")
    
    const [message, setMessage] = useState ("")

    const handleChangeName = (event) => {
     const value = event.target.value.trim()
     setName(value)
    }
  
    const handleSubmit = (event) => {
        event.preventDefault();

        if (name.length <= 1) {
          setNameError("Имя должно содержать минимум 2 символа")
        } else {
          const user = {
          name: name,
          email: email,
          message: message,
        }
        setNameError('')
        console.log(user)

        }
    }
 

  return (
    <form
      className={classes.contact__form}
      onSubmit={handleSubmit}
    >
      <label className={classes.contact__field}>
        <span className={classes.contact__label}>Имя</span>
        <input
        value={name}
        onChange={handleChangeName}
          className={classes.contact__input}
          type="text"
          placeholder="Артур Морган"
        />
        <p className={classes.error}>{nameError}</p>
      </label>

      <label className={classes.contact__field}>
        <span className={classes.contact__label}>Почта</span>
        <input
        value={email}
        onChange={(event) => setEmail(event.target.value)}
          className={classes.contact__input}
          type="email"
          placeholder="arthur@van-der-linde.com"
        />
      </label>

      <label className={classes.contact__field}>
        <span className={classes.contact__label}>Сообщение</span>
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className={classes.contact__textarea}
          placeholder="Расскажите, что у вас на уме..."
        ></textarea>
      </label>

      <div className={classes.contact__submit}>
        <Button type="submit">Отправить</Button>
      </div>
    </form>
  );
};
