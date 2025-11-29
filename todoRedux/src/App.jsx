import "./App.css";
import { Store } from "./context/Store";
import { Provider } from "react-redux";
import TodoForm from './components/TodoForm'
import Todos from './components/Todos'

function App() {
  return (
    <Provider store={Store}>
      <TodoForm />
      <Todos />
    </Provider>
  );
}

export default App;
