const ResultCard = ({ item }) => {
  return (
    <div className="w-80 h-80 relative bg-white rounded-2xl">
      <div className="h-full">
        {item.type == "photo" ? (
          <img
            className="h-full w-full object-cover rounded-2xl object-center"
            src={item.src}
          />
        ) : (
          ""
        )}
        {item.type == "video" ? (
          <video
            autoPlay
            muted
            loop
            className="h-full w-full object-cover rounded-2xl object-center"
            src={item.src}
          />
        ) : (
          ""
        )}
        {item.type == "gif" ? (
          <img
            className="h-full w-full object-cover rounded-2xl object-center"
            src={item.src}
          />
        ) : (
          ""
        )}
      </div>
      <div
        id="bottom"
        className="  px-6 py-10 w-full absolute  bottom-0 text-white">
        <h2 className="text-xl font-semibold capitalize">{item.title}</h2>
      </div>
    </div>
  );
};

export default ResultCard;
