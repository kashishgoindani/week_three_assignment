import First from './First';
import './App.css';

function App() {
  const colors = ['red', 'green', 'blue', 'yellow', 'orange'];
  return (
    <div className="App">
      {colors.map((c, index) => (
        <First key={index} color={c} />
      ))}
    </div>
  );
}
export default App;