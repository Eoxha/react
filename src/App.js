
import './App.css';
import SearchBar from './header/SearchBar';
import DisplayItems from './body/DisplayItems';

function App() {
  
  var cards = [
    {key:1 ,name:"a",year:"1", url:"https://makerworld.bblmw.com/makerworld/model/US80df5dcc2bfa67/design/2024-05-22_966c34685d79d.png"},
                {key:3 ,name:"b",year:"2", url:"https://makerworld.bblmw.com/makerworld/model/US80df5dcc2bfa67/design/2024-05-22_966c34685d79d.png"},
                {key:2 ,name:"c",year:"3", url:"https://makerworld.bblmw.com/makerworld/model/US80df5dcc2bfa67/design/2024-05-22_966c34685d79d.png"}
  ];
  return (
    <div className="App">
      <header className="App-header">
        <SearchBar resultsNo={cards.length}/>
        <DisplayItems items={cards}/>
      </header>
    </div>
  );
}

export default App;
