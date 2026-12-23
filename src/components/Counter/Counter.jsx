import classes from "./Counter.module.css";
import {useState} from 'react'
import { Count } from "./Count";
import {Typography} from '../index.js'

export const Counter = () => {
  const [count, setCount] = useState(0)

  const countPlus = () => {
    setCount((prev) => prev + 1)
  }
  
   const countMinus = () => {
    if (count <= 0){
        alert('Нельзя уйти в минусовое значение')
    } else {
        setCount((prev) =>  prev - 1);
    }
   }

  return (
    <section className={classes.counter}>
      <div className={classes.counter__inner}>
        <div className={classes.counter__box}>
          <span className={classes.counter__eyebrow}>Награда за голову</span>
          
          {/* <Typography 
          as="span" 
          className={classes.counter__title}
          >
            Счётчик
          </Typography> */}

          <h2 className={classes.counter__title}>Счётчик</h2>

          <div className={classes.counter__divider}>
            <span></span>
            <i>★</i>
            <span></span>
          </div>

          <div className={classes.counter__display}>
            <span className={classes.counter__currency}>$</span>
            <Count count={count}/>
          </div>

          <div className={classes.counter__controls}>
            <button
              type="button"
              className={classes.counter__btn}
              aria-label="Уменьшить"
              onClick={countMinus}
            >
              −
            </button>

            <button
              type="button"
              className={`${classes.counter__btn} ${classes.counter__btn_primary}`}
              aria-label="Увеличить"
              onClick={countPlus}
            >
              +
            </button>
          </div>

          <button type="button" className={classes.counter__reset}>
            Сбросить
          </button>
        </div>
      </div>
    </section>
  );
};