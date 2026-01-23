import { useEffect } from "react";
import { fetchGif, fetchPhotos, fetchVideos } from "../api/mediaApi";
import {
  setLoading,
  setResults,
  setError,
} from "../redux/features/searchSlice";
import { useDispatch, useSelector } from "react-redux";
import ResultCard from "./ResultCard";
const ResultGrid = () => {
  const dispatch = useDispatch();
  const { query, activeTab, results, loading, error } = useSelector(
    (store) => store.search,
  );

  function extractTitle(url) {
    const pathname = new URL(url).pathname;
    const slug = pathname.split("/").filter(Boolean).pop();

    // remove trailing numbers (like -855029)
    const cleaned = slug.replace(/-\d+$/, "");

    // convert to readable title
    return cleaned
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }

  const getData = async () => {
    if (!query) return dispatch(setResults([]));
    try {
      dispatch(setLoading());
      let data = [];
      if (activeTab === "photos") {
        let response = await fetchPhotos(query);
        data = response.results.map((item) => ({
          id: item.id,
          type: "photo",
          title: item.alt_description,
          thumbnail: item.urls.small,
          src: item.urls.full,
        }));
      } else if (activeTab === "videos") {
        let response = await fetchVideos(query);

        data = response.videos.map((item) => ({
          id: item.id,
          type: "video",
          title: extractTitle(item.url),
          thumbnail: item.image,
          src: item.video_files[0].link,
        }));
      } else if (activeTab === "gif") {
        let res = await fetchGif(query);
        data = res.results.map((item) => ({
          id: item.id,
          type: "gif",
          title: item.content_description,
          thumbnail: item.media_formats.gifpreview.url,
          src: item.media_formats.gif.url,
        }));
      }
      dispatch(setResults(data));
    } catch (error) {
      dispatch(setError(error.message));
    }
  };

  useEffect(() => {
    getData();
  }, [query, activeTab]);
  if (error) return <h1>Error</h1>;
  if (loading) return <h1>Loading...</h1>;

  return (
    <div className="flex flex-wrap justify-center  gap-5 py-6 px-10  ">
      {results.map((item, idx) => {
        return (
          <div key={idx}>
            <ResultCard item={item} />
          </div>
        );
      })}
    </div>
  );
};

export default ResultGrid;
