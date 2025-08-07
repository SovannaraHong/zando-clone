const SearchNav = ({ close }) => {
  return (
    <>
      <main className=" absolute top-0 left-0 w-full ">
        <div className="  bg-white p-8 z-50">
          <div className="flex items-center border-b border-gray-300 pb-2">
            <input
              type="text"
              placeholder="What are you searching for?"
              className="w-full text-lg font-medium text-gray-700 placeholder-gray-400 outline-none"
            />
            <button
              onClick={close}
              className="ml-2 text-xl text-gray-600 hover:text-black"
            >
              ✕
            </button>
          </div>

          <div className="mt-6">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-md font-semibold text-gray-700">
                Recent Searches
              </h2>
              <button className="text-sm text-black font-semibold hover:underline">
                Clear All
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default SearchNav;
