import "./App.css";
import Begikai from "./components/Begikai/Begikai";
import Vistos from "./components/Vistos/Vistos";
import Todo from "./components/Todo/Todo";

function App() {
  return (
    <div className="app">
      <Begikai />
      <Vistos />
      <Todo />
    </div>
  );
}

export default App;
