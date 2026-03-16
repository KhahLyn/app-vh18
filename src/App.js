import List from './component/List'
function App() {
  return (
    <>
    <List/>
    <img src="meo.jpg" width={800} height={800} />
    <h1> Con Meo</h1>
    <table border={1}>
      <tr>
        <th>STT</th>
        <th>Ma sinh vien</th>
        <th>Ho ten</th>
        <th>Diem</th>
      </tr>
      <tr>
        <td>1</td>
        <td>B23DVCN096</td>
        <td>To an an</td>
        <td>5</td>
        
      </tr>
    </table>
    </>
    
  );
}

export default App;
