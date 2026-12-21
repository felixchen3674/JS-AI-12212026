import DayNav from "../../../components/DayNav";
import "../day1-lecture.css";

export default function Lecture() {
  return (
    <div className="page lecture-page day1-lecture">
      <title>Day 1 — Lecture Canvas</title>
      <DayNav day="day1-html-css-dom" current="lecture" />
      {/* Blank canvas — write/demo live here during lecture. */}
      <div>hello world</div>
      <span>span 1</span>
      <span>span 2</span>
      <div className="div-title">Title</div>
      <h1 className="title">Title</h1>
      <h2 id="subtitle">Sub title</h2>
      <button>Click me</button>
      <div>
        Parent container
        <div>div 1</div>
        <div>div 2</div>{" "}
      </div>
      <form>
        <input />
        <input type="checkbox" /> <input type="radio" />
        <textarea></textarea>{" "}
        <select>
          <option>A</option> <option>B</option>
          <option>C</option>
        </select>
        <button>Submit</button>
      </form>
      <div>List items</div>
      <ul>
        <li>list item 1</li>
        <li>list item 2</li>
        <li>list item 3</li>
      </ul>
      <main></main>
      <aside></aside>
      <footer></footer>

      <table>
        <thead>
          <tr>
            <th>First name</th>
            <th>Last name</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>John</td>
            <td>Doe</td>
          </tr>
          <tr>
            <td>Joe</td>
            <td>Jone</td>
          </tr>
        </tbody>
      </table>

      <img src="https://media.istockphoto.com/id/1980276924/vector/no-photo-thumbnail-graphic-element-no-found-or-available-image-in-the-gallery-or-album-flat.jpg?s=612x612&w=0&k=20&c=ZBE3NqfzIeHGDPkyvulUw14SaWfDj2rZtyiKv3toItk=" />

      <div className="boxxxx">box1</div>
      <div className="boxxxx">box2</div>

      <div className="flex-demo">
        <div className="flex-item">item</div>
        <div className="flex-item">item</div>
        <div className="flex-item">item</div>
        <div className="flex-item">item</div>
        <div className="flex-item">item</div>
        <div className="flex-item">item</div>
        <div className="flex-item">item</div>
        <div className="flex-item">item</div>
        <div className="flex-item">item</div>
        <div className="flex-item">item</div>
        <div className="flex-item">item</div>
      </div>
    </div>
  );
}
