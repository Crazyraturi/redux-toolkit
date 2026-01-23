import { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../redux/features/searchSlice";

const SearchBar = () => {
  const [input, setInput] = useState("");

  const dispatch = useDispatch();

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(setQuery(input));
    setInput("");
  };
  return (
    <div>
      <form onSubmit={submitHandler} className="flex p-10 bg-gray-900 gap-2">
        <input
          value={input}
          required
          className=" w-full  border-2 px-4 py-2 text-xl rounded outline-none"
          type="text "
          placeholder="Search anything..."
          onChange={(e) => {
            setInput(e.target.value);
          }}
        />
        <button className=" active:scale-95 cursor-pointer border-2 px-4 py-2 text-xl rounded outline-none">
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
