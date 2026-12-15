import { Chapter01 } from "./chapters/chapter01/Chapter01";
import { Chapter02 } from "./chapters/chapter02/Chapter02";

function App() {
  return (
    <>
      {false && <Chapter01 />}
      <Chapter02 />
    </>
  );
}

export default App;
