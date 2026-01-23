import { useDispatch, useSelector } from "react-redux";
import { setActiveTab } from "../redux/features/searchSlice";

const Tabs = () => {
  const tabs = ["photos", "videos", "gif"];
  const dispatch = useDispatch();
  const activeTab = useSelector((state) => state.search.activeTab);

  return (
    <div className="flex gap-5 p-8 ">
      {tabs.map((elem, idx) => {
        return (
          <button
            onClick={() => {
              dispatch(setActiveTab(elem));
            }}
            className={`${
              activeTab == elem ? "bg-emerald-600" : " bg-gray-600"
            } active:scale-95 transition-all transit cursor-pointer px-5 py rounded-2xl uppercase`}
            key={idx}>
            {elem}
          </button>
        );
      })}
    </div>
  );
};

export default Tabs;
