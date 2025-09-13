const GithubCard = ({ repo }) => {
  return (
    <div className="flex flex-col justify-center bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
      <h3 className="text-2xl font-semibold text-gray-800 mb-2">{repo.name}</h3>
      <p className="text-gray-600 mb-4">{repo.description}</p>
      <a
        href={repo.html_url}
        target="_blank"
        className="text-blue-500 hover:underline">
        View on GitHub
      </a>
      <div className="flex gap-2 mt-2">
        {repo.topics.map((topic) => (
          <p
            key={topic}
            className="bg-green-600 py-1 text-center text-white font-semibold text-sm px-2 rounded-sm">
            {topic}
          </p>
        ))}
      </div>
    </div>
  );
};

export default GithubCard;
