import styles from './CharacterCard.module.css';
import { BorderBeam, Card } from 'antd';

const CharacterCard = ({ data }) => (
  <div className={styles.CardContainer}>
    <BorderBeam lineWidth={2}>
      <Card title={data.name}>
        <section className={styles.CardSection}>
          <img src={data.imageUrl} alt={data.name} />
          <ul>
            {data.films.map((film) => (
              <li key={film.id}>{film}</li>
            ))}
          </ul>
        </section>
      </Card>
    </BorderBeam>
  </div>
);

export default CharacterCard;
