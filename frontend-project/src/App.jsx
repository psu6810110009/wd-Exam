//src/app.jsx
import { useState } from 'react';

function App() {
  // 1. สร้าง State (ความจำของเด็กเสิร์ฟ) เอาไว้จำสิ่งที่ลูกค้าพิมพ์
  const [apiKey, setApiKey] = useState('');
  const [key, setKey] = useState('');
  const [value, setValue] = useState('');
  
  // สร้าง State เอาไว้จำผลลัพธ์ที่ตอบกลับมาจากหลังบ้าน
  const [result, setResult] = useState('รอคำสั่ง...');
  const [isError, setIsError] = useState(false); // เอาไว้เปลี่ยนสีข้อความ

  const BASE_URL = 'http://localhost:3000/api'; // ที่อยู่ร้านหลังบ้าน

  // 2. ฟังก์ชันอ่านข้อมูล (GET)
  const readData = async () => {
    if (!key) return alert('กรุณาใส่ชื่อเมนู (Key)');
    
    try {
      const response = await fetch(`${BASE_URL}/${key}`, {
        method: 'GET',
        headers: { 'api-key': apiKey } // ยื่นบัตร VIP
      });
      const data = await response.text();
      
      if (response.ok) {
        setResult(`สำเร็จ! ค่าที่ได้คือ: ${data}`);
        setIsError(false); // ไม่พัง (สีเขียว)
      } else {
        const errorObj = JSON.parse(data);
        setResult(`Error: ${errorObj.message}`);
        setIsError(true); // พัง (สีแดง)
      }
    } catch (error) {
      setResult('พัง! ติดต่อ Backend ไม่ได้ (เปิดรัน Backend รึยัง?)');
      setIsError(true);
    }
  };

  // 3. ฟังก์ชันบันทึกข้อมูล (POST)
  const writeData = async () => {
    if (!key || !value) return alert('กรุณาใส่ชื่อเมนู และ ราคา ให้ครบถ้วน');
    
    try {
      const response = await fetch(`${BASE_URL}/${key}/${value}`, {
        method: 'POST',
        headers: { 'api-key': apiKey } // ยื่นบัตร VIP
      });
      const data = await response.text();
      
      if (response.ok) {
        setResult('บันทึกสำเร็จ!');
        setIsError(false);
      } else {
        const errorObj = JSON.parse(data);
        setResult(`Error: ${errorObj.message}`);
        setIsError(true);
      }
    } catch (error) {
      setResult('พัง! ติดต่อ Backend ไม่ได้');
      setIsError(true);
    }
  };

  // 4. หน้าตาเว็บ (JSX - คือ HTML ที่ผสมร่างกับ JavaScript)
  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto', fontFamily: 'sans-serif' }}>
      <h2>ร้านอาหาร (React Frontend)</h2>
      
      {/* กล่องจัดระเบียบให้มันเรียงลงมาสวยๆ */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        <div>
          <label>บัตร VIP (API Key):</label>
          <input 
            style={{ width: '100%', padding: '8px' }}
            value={apiKey} 
            onChange={(e) => setApiKey(e.target.value)} // พิมพ์ปุ๊บ สั่งให้เด็กเสิร์ฟจำปั๊บ
            placeholder="ใส่ KEY_READ หรือ KEY_WRITE" 
          />
        </div>

        <div>
          <label>ชื่อเมนู (Key):</label>
          <input 
            style={{ width: '100%', padding: '8px' }}
            value={key} 
            onChange={(e) => setKey(e.target.value)} 
            placeholder="เช่น speed" 
          />
        </div>

        <div>
          <label>ราคา (Value):</label>
          <input 
            type="number" 
            style={{ width: '100%', padding: '8px' }}
            value={value} 
            onChange={(e) => setValue(e.target.value)} 
            placeholder="เช่น 200" 
          />
        </div>

        <button 
          onClick={readData} 
          style={{ padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}
        >
          อ่านข้อมูล (GET)
        </button>
        
        <button 
          onClick={writeData} 
          style={{ padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', cursor: 'pointer' }}
        >
          บันทึกข้อมูล (POST)
        </button>

        {/* กล่องแสดงผลลัพธ์ (สลับสีแดง/เขียว อัตโนมัติด้วย React) */}
        <div style={{ marginTop: '10px', padding: '15px', backgroundColor: '#eee', color: isError ? 'red' : 'green' }}>
          <strong>ผลลัพธ์:</strong> {result}
        </div>

      </div>
    </div>
  );
}

export default App;