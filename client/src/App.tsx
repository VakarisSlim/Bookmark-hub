import { useState } from "react";

function App() {
  // 1. Create a piece of state: "isClicked" starts as false
  const [isClicked, setIsClicked] = useState(false);

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-900">
      <button
        // 2. When clicked, flip true to false (or false to true)
        onClick={() => setIsClicked(!isClicked)}
        // 3. If isClicked is true, use emerald green. Otherwise, use blue!
        className={`px-6 py-3 font-semibold text-white rounded-lg shadow-lg transition-colors ${
          isClicked
            ? "bg-emerald-600 hover:bg-emerald-500"
            : "bg-blue-600 hover:bg-blue-500"
        }`}
      >
        {isClicked ? "Clicked! (Green)" : "Click Me! (Blue)"}
      </button>
    </div>
  );
}

export default App;
