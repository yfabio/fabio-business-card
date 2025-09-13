const FilterButtons = ({ data, onTopicHandler }) => {
  return (
    <div className="flex items-center text-sm justify-center gap-2">
      {["All", ...new Set(data.repos.map((e) => e.topics).flat(Infinity))].map(
        (topic) => (
          <button
            key={topic}
            name={topic}
            onClick={onTopicHandler}
            className="bg-gray-600 py-2 px-2 text-white rounded-sm transition duration-200 hover:bg-gray-700">
            {topic}
          </button>
        )
      )}
    </div>
  );
};

export default FilterButtons;
