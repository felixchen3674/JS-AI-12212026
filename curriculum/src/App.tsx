import { Routes, Route } from "react-router-dom";
import Home from "./Home";

import IdeShortcuts from "./general/IdeShortcuts";
import CommonSense from "./general/CommonSense";

import D1Lecture from "./1-web-fundamentals/day1-html-css-dom/lecture/Lecture";
import D1Notes from "./1-web-fundamentals/day1-html-css-dom/Notes";
import D1Practice from "./1-web-fundamentals/day1-html-css-dom/Practice";
import D1Concepts from "./1-web-fundamentals/day1-html-css-dom/Concepts";

import D2Lecture from "./1-web-fundamentals/day2-typescript-core/lecture/Lecture";
import D2Notes from "./1-web-fundamentals/day2-typescript-core/Notes";
import D2Practice from "./1-web-fundamentals/day2-typescript-core/Practice";
import D2Concepts from "./1-web-fundamentals/day2-typescript-core/Concepts";
import D2Lab from "./1-web-fundamentals/day2-typescript-core/Lab";

import D3Lecture from "./1-web-fundamentals/day3-javascript-core/lecture/Lecture";
import D3Notes from "./1-web-fundamentals/day3-javascript-core/Notes";
import D3Practice from "./1-web-fundamentals/day3-javascript-core/Practice";
import D3Concepts from "./1-web-fundamentals/day3-javascript-core/Concepts";
import D3Lab from "./1-web-fundamentals/day3-javascript-core/Lab";

import D4Lecture from "./1-web-fundamentals/day4-js-functions/lecture/Lecture";
import D4Notes from "./1-web-fundamentals/day4-js-functions/Notes";
import D4Practice from "./1-web-fundamentals/day4-js-functions/Practice";
import D4Concepts from "./1-web-fundamentals/day4-js-functions/Concepts";
import D4Lab from "./1-web-fundamentals/day4-js-functions/Lab";

import D5Lecture from "./1-web-fundamentals/day5-promises-apis/lecture/Lecture";
import D5Notes from "./1-web-fundamentals/day5-promises-apis/Notes";
import D5Practice from "./1-web-fundamentals/day5-promises-apis/Practice";
import D5Concepts from "./1-web-fundamentals/day5-promises-apis/Concepts";
import D5Lab from "./1-web-fundamentals/day5-promises-apis/Lab";

import D6Lecture from "./2-react-fundamentals/day6-components-basics/lecture/Lecture";
import D6Notes from "./2-react-fundamentals/day6-components-basics/Notes";
import D6Practice from "./2-react-fundamentals/day6-components-basics/Practice";
import D6Concepts from "./2-react-fundamentals/day6-components-basics/Concepts";
import D6Lab from "./2-react-fundamentals/day6-components-basics/Lab";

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
      <Route path="/web-fundamentals/day2-typescript-core/lecture" element={<D2Lecture />} />
      <Route path="/web-fundamentals/day2-typescript-core/notes" element={<D2Notes />} />
      <Route path="/web-fundamentals/day2-typescript-core/practice" element={<D2Practice />} />
      <Route path="/web-fundamentals/day2-typescript-core/concepts" element={<D2Concepts />} />
      <Route path="/web-fundamentals/day2-typescript-core/lab" element={<D2Lab />} />

      <Route path="/web-fundamentals/day3-javascript-core/lecture" element={<D3Lecture />} />
      <Route path="/web-fundamentals/day3-javascript-core/notes" element={<D3Notes />} />
      <Route path="/web-fundamentals/day3-javascript-core/practice" element={<D3Practice />} />
      <Route path="/web-fundamentals/day3-javascript-core/concepts" element={<D3Concepts />} />
      <Route path="/web-fundamentals/day3-javascript-core/lab" element={<D3Lab />} />

      <Route path="/web-fundamentals/day4-js-functions/lecture" element={<D4Lecture />} />
      <Route path="/web-fundamentals/day4-js-functions/notes" element={<D4Notes />} />
      <Route path="/web-fundamentals/day4-js-functions/practice" element={<D4Practice />} />
      <Route path="/web-fundamentals/day4-js-functions/concepts" element={<D4Concepts />} />
      <Route path="/web-fundamentals/day4-js-functions/lab" element={<D4Lab />} />

      <Route path="/web-fundamentals/day5-promises-apis/lecture" element={<D5Lecture />} />
      <Route path="/web-fundamentals/day5-promises-apis/notes" element={<D5Notes />} />
      <Route path="/web-fundamentals/day5-promises-apis/practice" element={<D5Practice />} />
      <Route path="/web-fundamentals/day5-promises-apis/concepts" element={<D5Concepts />} />
      <Route path="/web-fundamentals/day5-promises-apis/lab" element={<D5Lab />} />

      <Route path="/react-fundamentals/day6-components-basics/lecture" element={<D6Lecture />} />
      <Route path="/react-fundamentals/day6-components-basics/notes" element={<D6Notes />} />
      <Route path="/react-fundamentals/day6-components-basics/practice" element={<D6Practice />} />
      <Route path="/react-fundamentals/day6-components-basics/concepts" element={<D6Concepts />} />
      <Route path="/react-fundamentals/day6-components-basics/lab" element={<D6Lab />} />

      {/* General Notes */}
      <Route path="/general/ide-shortcuts" element={<IdeShortcuts />} />
      <Route path="/general/common-sense" element={<CommonSense />} />
    </Routes>
  );
}

export default App;
