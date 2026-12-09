import styles from './Main.module.css';
import { PlusCircleFilled } from '@ant-design/icons';
import { Button, Tooltip, Input, BorderBeam, Card } from 'antd';
import { useState, useEffect } from 'react';

const url = 'https://api.disneyapi.dev/character';

const Main = () => {
  const [count, setCount] = useState(0);

  const [id, setId] = useState('');
  const [data, setData] = useState(null);

  const fetchDataById = async () => {
    if (!id) {
      return;
    }

    const fetchData = async () => {
      try {
        const response = await fetch(`${url}/${id}`);
        response.json().then((jsonData) => {
          console.log(jsonData);
          setData(jsonData.data);
        });
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  };

  return (
    <div className={styles.Main}>
      <Tooltip title="Add 1">
        <Button type="primary" shape="circle" icon={<PlusCircleFilled />} onClick={() => setCount(count + 1)} />
      </Tooltip>

      <p>Count: {count}</p>

      <hr />

      <h1>Disney Character Card</h1>

      <Input placeholder="Enter Id" value={id} onChange={(e) => setId(e.target.value)} />
      <Button type="primary" onClick={fetchDataById}>
        Get Character Data
      </Button>

      {data && (
        <div className={styles.CardContainer}>
          <BorderBeam lineWidth={2}>
            <Card title={data.name}>
              <section>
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
      )}
    </div>
  );
};

export default Main;
