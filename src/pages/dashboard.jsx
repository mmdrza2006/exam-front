import { useEffect, useState } from 'react';
import axios from 'axios';
import Modal from '../components/Modal';

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);

  const load = async () => {
    const res = await axios.get('http://localhost:4000/api/items');
    setItems(res.data);
  };

  useEffect(() => { load(); }, []);

  return (
    <div style={{ padding: 20 }}>
      <button onClick={() => setOpen(true)}>➕ افزودن</button>

      <table border="1" width="100%">
        <tbody>
          {items.map(i => (
            <tr key={i._id}>
              <td>{i.title}</td>
              <td>{i.description}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {open && <Modal onClose={() => { setOpen(false); load(); }} />}
    </div>
  );
}