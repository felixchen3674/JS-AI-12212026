import { Routes, Route } from "react-router-dom";
import Home from "./Home";

import IdeShortcuts from "./general/IdeShortcuts";
import CommonSense from "./general/CommonSense";

import D1Lecture from "./web-fundamentals/day1-html-css-dom/lecture/Lecture";
import D1Notes from "./web-fundamentals/day1-html-css-dom/Notes";
import D1Practice from "./web-fundamentals/day1-html-css-dom/Practice";
import D1Concepts from "./web-fundamentals/day1-html-css-dom/Concepts";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/web-fundamentals/day1-html-css-dom/lecture" element={<D1Lecture />} />
      <Route path="/web-fundamentals/day1-html-css-dom/notes" element={<D1Notes />} />
      <Route
        path="/web-fundamentals/day1-html-css-dom/practice"
        element={<D1Practice />}
      />
      <Route
        path="/web-fundamentals/day1-html-css-dom/concepts"
        element={<D1Concepts />}
      />
      {/* General Notes */}
      <Route path="/general/ide-shortcuts" element={<IdeShortcuts />} />
      <Route path="/general/common-sense" element={<CommonSense />} />
    </Routes>
  );
}

export default App;
