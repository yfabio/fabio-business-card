const HomePage = () => {
  return (
    <>
      <div className="flex items-center justify-center gap-2">
        <p className="bg-gray-600 py-2 px-2 text-white rounded-sm transition duration-200 hover:bg-gray-700">
          Desktop
        </p>
        <p className="bg-gray-600 py-2 px-2 text-white rounded-sm transition duration-200 hover:bg-gray-700">
          Mobile
        </p>
        <p className="bg-gray-600 py-2 px-2 text-white rounded-sm transition duration-200 hover:bg-gray-700">
          Web
        </p>
        <p className="bg-gray-600 py-2 px-2 text-white rounded-sm transition duration-200 hover:bg-gray-700">
          Backend
        </p>
        <p className="bg-gray-600 py-2 px-2 text-white rounded-sm transition duration-200 hover:bg-gray-700">
          Frontend
        </p>
      </div>
      <div className="flex flex-col flex-wrap items-center md:flex-row gap-4 mt-4">
        <div className="flex flex-col items-center w-64 rounded-md gap-2 shadow transition duration-300 hover:scale-105">
          <img
            className="w-full h-full object-cover"
            src="https://raw.githubusercontent.com/yfabio/moviefx/master/screenshots/home.png"
            alt="image"
          />

          <div className="flex flex-col items-center gap-2 p-4">
            <a
              className="flex items-center gap-2 font-bold text-center"
              href="https://github.com/yfabio/moviefx"
              target="_blank">
              <i className="fa-brands fa-github text-2xl"></i>
              <h2 className="text-2xl font-bold capitalize">moveifx</h2>
            </a>
            <p className="font-thin text-xl">
              This app is a replica of TMDB website
            </p>
            <p className="font-thin text-xl text-justify">
              Language: <span className="font-semibold">Java</span>
            </p>
            <div className="flex gap-2">
              <p className="bg-green-600 text-white font-bold py-1 px-2 rounded-sm">
                Desktop
              </p>
              <p className="bg-green-600 text-white font-bold py-1 px-2 rounded-sm">
                Desktop
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center mt-4 gap-2">
        <a
          className="bg-indigo-600 text-white py-2 px-4 border rounded-sm focus:bg-white focus:text-indigo-600 focus:border-indigo-600 hover:bg-white hover:text-indigo-600 hover:border-indigo-600"
          href="#">
          Previous
        </a>
        <div className="flex items-center gap-2">
          <a
            className="bg-indigo-600 text-white py-2 px-4 border rounded-sm focus:bg-white focus:text-indigo-600 focus:border-indigo-600 hover:bg-white hover:text-indigo-600 hover:border-indigo-600"
            href="#">
            1
          </a>
          <a
            className="bg-indigo-600 text-white py-2 px-4 border rounded-sm focus:bg-white focus:text-indigo-600 focus:border-indigo-600 hover:bg-white hover:text-indigo-600 hover:border-indigo-600"
            href="#">
            2
          </a>
        </div>
        <button
          disabled
          className="bg-indigo-600 text-white py-2 px-4 border rounded-sm disabled:opacity-50 focus:bg-white focus:text-indigo-600 focus:border-indigo-600 hover:bg-white hover:text-indigo-600 hover:border-indigo-600"
          href="#">
          Next
        </button>
      </div>
    </>
  );
};

export default HomePage;
