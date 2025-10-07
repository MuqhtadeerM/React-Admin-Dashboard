import "./App.css";
import Content from "./layout/Content/Content";
import Sidebar from "./layout/Sidebar/sidebar";

function App() {
  return (
    <>
      <div className="app">
        <Sidebar />
        <Content />
      </div>
    </>
  );
}

export default App;
