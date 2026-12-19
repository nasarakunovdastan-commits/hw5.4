import classes from "./HeroBlock.module.css";

export const HeroBlock = () => {
  return (
    <section className={classes.hero_block}>
      <div className={classes.hero_block__content}>
        <span className={classes.hero_block__eyebrow}>
          Rockstar Games presents
        </span>

        <h1 className={classes.hero_block__title}>
          <span className={classes.hero_block__title_top}>Red Dead</span>
          <span className={classes.hero_block__title_bottom}>Redemption</span>
          <span className={classes.hero_block__title_num}>II</span>
        </h1>

        <div className={classes.hero_block__divider}>
          <span></span>
          <i>★</i>
          <span></span>
        </div>

        <p className={classes.hero_block__text}>
          Закон наступает на пятки, эпоха банд уходит в прошлое. Присоединяйся к
          банде Датча ван дер Линде и выживи на пути к свободе в сердце Дикого
          Запада.
        </p>

        <div className={classes.hero_block__buttons}>
          <a
            href="#play"
            className={`${classes.hero_block__btn} ${classes["hero_block__btn--primary"]}`}
          >
            Начать путь
          </a>

          <a
            href="#trailer"
            className={`${classes.hero_block__btn} ${classes["hero_block__btn--ghost"]}`}
          >
            ▶ Смотреть трейлер
          </a>
        </div>

        <ul className={classes.hero_block__stats}>
          <li>
            <strong>1899</strong>
            <span>Год действия</span>
          </li>

          <li>
            <strong>5</strong>
            <span>Штатов</span>
          </li>

          <li>
            <strong>100+</strong>
            <span>Часов истории</span>
          </li>
        </ul>
      </div>

      <aside className={classes.hero_block__poster} aria-label="Wanted">
        <div className={classes.hero_block__poster_inner}>
          <h2>WANTED</h2>

          <div className={classes.hero_block__poster_photo}>
            <span>☠</span>
          </div>

          <h3>Arthur Morgan</h3>
          <p>Dead or Alive</p>

          <div className={classes.hero_block__poster_reward}>
            <small>Reward</small>
            <strong>$ 1000</strong>
          </div>
        </div>
      </aside>
    </section>
  );
};
