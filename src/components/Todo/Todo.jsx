import { useState } from "react";

function Todo() {
  const[(tasks, setTasks)] = useState([]);
}
return (
  <div>
    <h1>To-do aplikacija</h1>
    <form>
      <input type="text" placeholder="Iveskite tekste nauja uzduoti" />
      <button type="submit">Prideti</button>
      <button type="submit">Istrinti</button>
    </form>
    
  </div>
);
export default Todo;
