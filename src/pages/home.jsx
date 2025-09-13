import FilterButtons from "../components/FilterButtons";
import GithubCard from "../components/GithubCard";
import Pagination from "../components/Pagination";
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

      const pages = Math.ceil(data.public_repos / per_page);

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

  const onPageChangeHandler = (e) => {
    switch (e.target.name) {
      case "previous":
        setPage((page) => page - 1);
        break;
      case "next":
        setPage((page) => page + 1);
        break;
    }
  };

  return (
    <>
      {loading && data.repos.length === 0 ? (
        <Spinner />
      ) : (
        <>
          <FilterButtons
            data={data}
            onTopicHandler={onTopicHandler}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {data.repos.map((repo) => (
              <GithubCard
                key={repo.id}
                repo={repo}
              />
            ))}
          </div>
          {data.totalRepos > per_page && (
            <Pagination
              page={page}
              per_page={per_page}
              data={data}
              onChange={onPageChangeHandler}
            />
          )}
        </>
      )}
    </>
  );
};

export default HomePage;
