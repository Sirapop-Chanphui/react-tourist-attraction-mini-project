import TravelList from "./components/TravelList/TravelList";
import SearchInput from "./components/common/SearchInput";
import { useState } from "react";

function App() {
  const [search, setSearch] = useState("");
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold text-sky-500 text-center mb-10 caret-transparent">
        เที่ยวไหนดี
      </h1>

      <SearchInput value={search} onChange={setSearch} />

      <TravelList search={search} onTagClick={setSearch} />
    </div>
  );
}

export default App;
