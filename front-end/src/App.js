import { Route, Routes } from "react-router-dom";
import MemberList from "./pages/memberList";
import AddMember from "./pages/addMember";

function App() {
  return (
    <div>
      <header></header>
      <Routes>
        <Route path="/" element={<MemberList />} />
        <Route path="/add" element={<AddMember />} />
      </Routes>
    </div>
  );
}

export default App;
