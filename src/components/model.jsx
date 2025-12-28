import { useState } from 'react';
import axios from 'axios';

export default function Modal({ onClose }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const submit = async () => {
    await axios.post('http://localhost:4000/api/items', {
      title,
      description
    });
    onClose();
  };

  return (
    <div style={{
      position:'fixed',
      inset:0,
      background:'#0006',
      display:'flex',
      alignItems:'center',
      justifyContent:'center'
    }}>
      <div style={{ background:'#fff', padding:20 }}>
        <input placeholder="منوان" onChange={e => setTitle(e.target.value)} />
        <input placeholder="توضیح" onChange={e => setDescription(e.target.value)} />
        <button onClick={submit}>ثبت</button>
        <button onClick={onClose}>بستن</button>
      </div>
    </div>
  );
}