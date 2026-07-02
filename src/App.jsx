import { useState } from "react"
import Popup from "./components/Popup"

const App = function () {
  const [popUp, setPopUp] = useState(false)
  const [editPopUp, setEditPopUp] = useState(false)

  return (
    <div className="h-screen flex justify-center items-center gap-8 bg-[#181818]">
      <button
        className="bg-red-500 hover:bg-red-600 transition px-6 py-3 rounded-xl font-semibold cursor-pointer shadow-lg"
        onClick={() => setPopUp(true)}
      >
        Delete
      </button>

      <Popup
        popUp={popUp}
        setPopUp={setPopUp}
        text="Delete"
        description="Are you sure you want to delete this item?"
      />

      <button
        className="bg-blue-500 hover:bg-blue-600 transition px-6 py-3 rounded-xl font-semibold cursor-pointer shadow-lg"
        onClick={() => setEditPopUp(true)}
      >
        Edit
      </button>

      <Popup
        popUp={editPopUp}
        setPopUp={setEditPopUp}
        text="Edit"
        description="Are you sure you want to edit this item?"
      />
    </div>
  )
}

export default App