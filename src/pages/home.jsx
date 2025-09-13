import Spinner from "../components/Spinner";

import { useState, useEffect } from "react";

const url = import.meta.env.VITE_GITHUB_API;
const per_page = Number(import.meta.env.VITE_PER_PAGE);

const HomePage = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({
    repos: [],
    totalRepos: 0,
    pages: 0,
  });

  const [page, setPage] = useState(1);

  const fetchRepos = async (page = 1) => {
    try {
      let res = await fetch(
        `${url}/users/yfabio/repos?per_page=${per_page}&page=${page}`
      );

      let data = await res.json();

      const mapped = data.map((e) => {
        return {
          id: e.id,
          name: e.name,
          html_url: e.html_url,
          description: e.description,
          langauge: e.language,
          topics: e.topics,
        };
      });

      res = await fetch(`${url}/users/yfabio`);
      data = await res.json();

      const pages = Array.from(
        { length: Math.ceil(data.public_repos / per_page) },
        (_, i) => i + 1
      );

      setData({ repos: mapped, totalRepos: data.public_repos, pages: pages });
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRepos(page);
  }, [page]);

  const onTopicHandler = (e) => {
    if (e.target.name === "All") {
      setPage(page);
      fetchRepos(page);
    } else {
      setData((data) => {
        return {
          ...data,
          repos: data.repos.filter((repo) =>
            repo.topics.includes(e.target.name)
          ),
        };
      });
    }
  };

  const onPreviousHandler = () => {
    setPage((page) => page - 1);
  };
  const onNextPageHandler = (e) => {
    const nextPage = Number(e.target.name);
    setPage(nextPage);
  };
  const onNextHandler = () => {
    setPage((page) => page + 1);
  };

  return (
    <>
      {loading && data.repos.length === 0 ? (
        <Spinner />
      ) : (
        <>
          <div className="flex items-center text-sm justify-center gap-2">
            {[
              "All",
              ...new Set(data.repos.map((e) => e.topics).flat(Infinity)),
            ].map((topic) => (
              <button
                key={topic}
                name={topic}
                onClick={onTopicHandler}
                className="bg-gray-600 py-2 px-2 text-white rounded-sm transition duration-200 hover:bg-gray-700">
                {topic}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {data.repos.map((repo) => (
              <div
                key={repo.id}
                className="flex flex-col justify-center bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                  {repo.name}
                </h3>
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
            ))}
          </div>
          {data.totalRepos > per_page && (
            <div className="flex items-center justify-center text-sm mt-8 gap-2">
              <button
                onClick={onPreviousHandler}
                disabled={page === 1}
                className="paginationButton"
                href="#">
                Previous
              </button>
              <div className="flex items-center gap-2">
                {data.pages &&
                  data.pages.map((value) => (
                    <button
                      key={value}
                      name={value}
                      onClick={onNextPageHandler}
                      className={`paginationButton ${
                        page === value ? "paginationActive" : ""
                      }`}>
                      {value}
                    </button>
                  ))}
              </div>
              <button
                onClick={onNextHandler}
                disabled={page + per_page > data.totalRepos}
                className="paginationButton">
                Next
              </button>
            </div>
          )}
        </>
      )}
    </>
  );
};

export default HomePage;
