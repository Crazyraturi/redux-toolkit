import React from 'react'
import { fetchGif, fetchPhotos, fetchVideos ,} from './api/mediaApi.js';

const App = () => {
  return (
    <div className="h-screen text-white    w-full bg-gray-950">
      <button
        className="bg-green-400 px-5 py-2 rounded-2xl m-5 cursor-pointer"
        onClick={async () => {
          const data = await fetchPhotos("dog");

          console.log(data.results);
        }}>
        {" "}
        Get photos
      </button>

      <button
        className="bg-green-400 px-4 py-2 m-5 rounded-2xl cursor-pointer"
        onClick={async () => {
          const data = await fetchVideos("dog");

          console.log(data.videos);
        }}>
        {" "}
        Get videos
      </button>
      <button
        className="bg-green-400 px-4 py-2 m-5 rounded-2xl cursor-pointer"
        onClick={async () => {
          const data = await fetchGif("dog");

          console.log(data.results);
        }}>
        {" "}
        Get gifs
      </button>
    </div>
  );
}

export default App