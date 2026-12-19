import classes from "./EmptyState.module.css";

export const EmptyState = ({
  title = "Здесь пока пусто",
  text = "Банда ушла дальше, а следов не оставила. Загляните позже.",
}) => {
  return (
    <div className={classes.empty_state}>
      <div className={classes.empty_state__icon}>☠</div>
      <h3 className={classes.empty_state__title}>{title}</h3>
      <div className={classes.empty_state__divider}>
        <span></span>
        <i>★</i>
        <span></span>
      </div>
      <p className={classes.empty_state__text}>{text}</p>
    </div>
  );
};