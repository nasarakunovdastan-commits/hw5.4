import classes from "./Card.module.css";

export const Card = ({ card }) => {
  return (
    <article className={classes.card} id={card.anchor}>
      <div
        className={classes.card__img}
        style={{ backgroundImage: `url(${card.image})` }}
        role="img"
        aria-label={card.title}
      ></div>

      <div className={classes.card__body}>
        <span className={classes.card__num}>{card.id}</span>
        <h3>{card.title}</h3>
        <p>{card.subtitle}</p>
      </div>
    </article>
  );
};
