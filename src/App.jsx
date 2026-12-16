import Header from "../../header";
import { Study } from "./chapters/study/study";
import { HumanList } from "./chapters/humans/HumanList";
import { HumanDetail } from "./chapters/humans/HumanDetail";
import { HumanInsert } from "./chapters/humans/HumanInsert";
import { Route, Routes } from "react-router";

function App() {
  return (
    <>
      {false && <Chapter01 />}
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <div>
              <h2>메인화면</h2>
            </div>
          }
        />
        <Route path="/study" element={<Study />} />
        <Route path="/humans" element={<HumanList />} />
        <Route path="/human" element={<HumanDetail />} />
        <Route path="/create" element={<HumanInsert />} />
        <Route path="*" element={<h3>존재하지 않는 페이지 입니다.</h3>} />
      </Routes>
    </>
  );
}

export default App;
