import logo from './logo.svg';
import './App.css';
import ProgressBar from './components/ProgressBar';

function App() {
  return (
    <div className="App">
        <ProgressBar progress={10}/>
         <ProgressBar progress={30}/>
          <ProgressBar progress={50}/>
           <ProgressBar progress={70}/>
    </div>
  );
}

export default App;
