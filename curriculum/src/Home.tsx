import { Link } from "react-router-dom";
import DayNav from "./components/DayNav";
import {
  PAGE_LABELS,
  CATEGORIES,
  dayNumber,
  pageHref,
  topicPageHref,
  topicPartHref,
  type Day,
  type Topic,
  type Track,
} from "./curriculum";

// A topic split across several named pages rather than the usual notes/practice/concepts
// trio: each part is listed under its group heading ("Foundation" / "Advanced") with its
// own one-line blurb, since the titles alone don't say what's on them.
function TopicParts({ category, day, topic }: { category: Track; day: Day; topic: Topic }) {
  const groups = [...new Set(topic.parts!.map((p) => p.group))];

  return (
    <ul>
      {groups.map((group) => (
        <li key={group}>
          <em>{group}</em>
          <ul>
            {topic.parts!
              .filter((p) => p.group === group)
              .map((part) => (
                <li key={part.slug}>
                  <Link to={topicPartHref(category.slug, day.slug, topic.slug, part.slug)}>
                    {part.title}
                  </Link>
                  <br />
                  <span className="not-built">{part.blurb}</span>
                </li>
              ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

function DayRow({ category, day }: { category: Track; day: Day }) {
  if (day.topics) {
    return (
      <li>
        <strong>{day.title}</strong>
        <ul>
          {day.topics.map((topic) => (
            <li key={topic.slug}>
              {topic.title}
              <br />
              {topic.parts ? (
                <TopicParts category={category} day={day} topic={topic} />
              ) : topic.pages.length > 0 ? (
                topic.pages.map((page, i) => (
                  <span key={page}>
                    {i > 0 && " · "}
                    <Link to={topicPageHref(category.slug, day.slug, topic.slug, page)}>
                      {PAGE_LABELS[page]}
                    </Link>
                  </span>
                ))
              ) : (
                <span className="not-built">Not yet built</span>
              )}
            </li>
          ))}
        </ul>
      </li>
    );
  }

  return (
    <li>
      <strong>
        Day {dayNumber(day)} — {day.title}
      </strong>
      <br />
      {day.pages.length > 0 ? (
        day.pages.map((page, i) => (
          <span key={page}>
            {i > 0 && " · "}
            <Link to={pageHref(category.slug, day.slug, page)}>
              {PAGE_LABELS[page]}
            </Link>
          </span>
        ))
      ) : (
        <span className="not-built">Not yet built</span>
      )}
    </li>
  );
}

export default function Home() {
  return (
    <div className="page home-page">
      <title>JS + AI Curriculum</title>
      <DayNav />
      <h1>JS + AI Curriculum</h1>
      <ul>
        <DayRow category={CATEGORIES[0]} day={CATEGORIES[0].days[0]} />
        <DayRow category={CATEGORIES[0]} day={CATEGORIES[0].days[1]} />
        <DayRow category={CATEGORIES[0]} day={CATEGORIES[0].days[2]} />
        <DayRow category={CATEGORIES[0]} day={CATEGORIES[0].days[3]} />
        <DayRow category={CATEGORIES[0]} day={CATEGORIES[0].days[4]} />
        <DayRow category={CATEGORIES[1]} day={CATEGORIES[1].days[0]} />
      </ul>
    </div>
  );
}