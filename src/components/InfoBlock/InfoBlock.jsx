import classes from "./InfoBlock.module.css";
import {EmptyState, Card} from '../index.js'
import story from "../../../assets/story.jpg";
import characters from "../../../assets/characters.jpg";
import world from "../../../assets/world.jpeg";

 const cardsInfo = [
  {
    id: "01",
    title: "Сюжет",
    subtitle:
      "После провального ограбления в Блэкуотере банда уходит в горы. Преследование агентов Пинкертона.",
    image: story,
  },
  {
    id: "02",
    anchor: "characters",
    title: "Персонажи",
    subtitle:
      "Артур, Датч, Джон, Сэди, Хавьер. У каждого свои мотивы, свои грехи и своя цена за свободу.",
    image: characters,
  },
  {
    id: "03",
    anchor: "world",
    title: "Мир",
    subtitle:
      "Заснеженные хребты, болота, прерии и шумные города. Огромный открытый мир живёт своей жизнью.",
    image: world,
  },
];

export const InfoBlock = () => {
  return (
    <section className={classes.info_block} id="story">
      <div className={classes.info_block__inner}>
        <header className={classes.info_block__head}>
          <span className={classes.info_block__eyebrow}>Дикий Запад · 1899</span>
          <h2 className={classes.info_block__title}>
            О <span>игре</span>
          </h2>
          <div className={classes.info_block__divider}>
            <span></span>
            <i>★</i>
            <span></span>
          </div>
          <p className={classes.info_block__lead}>
            Эпоха outlaw-банд подходит к концу. Артур Морган и банда Датча бегут
            от закона через пять штатов, а каждый выбор определяет, кем он
            станет перед концом пути.
          </p>
        </header>

        <div className={classes.info_block__cards}>
          {cardsInfo.length > 0 ? 
            cardsInfo.map((card) => (
              <Card card={card} key={card.id} />
            )) : <EmptyState />
          }
        </div>

        <blockquote className={classes.info_block__quote}>
          «Мы живём в мире, который не любит таких, как мы.»
          <cite>Артур Морган</cite>
        </blockquote>
      </div>
    </section>
  );
};


