// Import the exercise you want to display
import Time from "./exercises/ex1";
import App2 from "./exercises/ex2";
import UserList from "./exercises/ex3";
import App3 from "./context/UserContext";

// import Ex3 from "./exercises/Ex3";

function App() {
  return (
    <div className="App">
      <Time />
      <App2 /> 
      <UserList />
      {/* <Ex3 /> */}
      <App3/>
    </div>
  );
}

export default App;
