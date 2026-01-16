import React from "react";

function SearchInput({ value, onChange }) {
  return (
    <div className="mb-16 mx-24">
      <label className="caret-transparent">ค้นหาที่เที่ยว</label>
      <input
        type="text"
        placeholder="หาที่เที่ยวแล้วไปกัน .."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full text-center border-b border-gray-300 focus:outline-none py-2"
      />
    </div>
  );
}

export default SearchInput;
