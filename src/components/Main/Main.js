import styles from './Main.module.css';
import { PlusCircleFilled } from '@ant-design/icons';
import { Button, Tooltip, Input, BorderBeam, Card } from 'antd';
import { useState, useEffect } from 'react';
import CharacterCard from '../CharacterCard/CharacterCard';

const url = 'https://api.disneyapi.dev/character';

const Main = () => {
  const [count, setCount] = useState(0);

  const [queryName, setQueryName] = useState('');
  const [data, setData] = useState([]);

  const fetchDataByName = async () => {
    if (!queryName) {
      return;
    }

    const queryParam = queryName.replaceAll(' ', '%20');

    const fetchData = async () => {
      try {
        const response = await fetch(`${url}?name=${queryParam}`);
        response.json().then((jsonData) => setData(jsonData.data));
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

      <h1>Disney Character Cards</h1>

      <Input placeholder="Enter Character Name" value={queryName} onChange={(e) => setQueryName(e.target.value)} onPressEnter={fetchDataByName} />
      <Button type="primary" onClick={fetchDataByName}>
        Get Character Data
      </Button>

      <section>
        {data.map((datum) => (
          <CharacterCard key={datum.id} data={datum} />
        ))}
      </section>
    </div>
  );
};

export default Main;
