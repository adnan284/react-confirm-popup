const Popup = ({ popUp, setPopUp, text, description }) => {
  return (
    <>
      {popUp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="relative w-140 rounded-3xl border border-white/10 bg-[#232323] p-10 text-white shadow-2xl">
            <button
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-red-500 cursor-pointer"
              onClick={() => setPopUp(false)}
            >
              ✕
            </button>

            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-yellow-500/20 text-5xl pb-5">
                ⚠️
              </div>

              <h1 className="mb-3 text-4xl font-bold">
                {text}
              </h1>

              <p className="mb-10 text-lg text-gray-300">
                {description}
              </p>

              <div className="flex gap-5">
                <button
                  className="rounded-xl bg-white/10 px-8 py-3 font-medium transition hover:bg-white/20 cursor-pointer"
                  onClick={() => setPopUp(false)}
                >
                  Cancel
                </button>

                <button
                  className={`rounded-xl px-8 py-3 font-medium transition cursor-pointer ${
                    text === "Delete"
                      ? "bg-red-500 hover:bg-red-600"
                      : "bg-blue-500 hover:bg-blue-600"
                  }`}
                  onClick={() => setPopUp(false)}
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Popup