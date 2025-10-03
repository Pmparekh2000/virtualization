import logo from './logo.svg';
import './App.css';
import VirtualizedList from './components/VirtualizedList';
import { DATA_LIST } from './constants/list';

function App() {
  return (
    <div className="App">
      <VirtualizedList dataList={DATA_LIST} height={400} width={300} itemHeight={25}/>
    </div>
  );
}

export default App;
