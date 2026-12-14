// app component
import { useState } from "react";
import type { Activity } from "./types";
import "./App.css";

const ratingOptions = [
  { key: "enjoyment", label: "Enjoyment" },
  { key: "productivity", label: "Productivity" },
  { key: "cost", label: "Cost" },
  { key: "time", label: "Time required" },
  { key: "energy", label: "Energy required" },
] as const;

type RatingKey = (typeof ratingOptions)[number]["key"];
type Ratings = Pick<Activity, RatingKey>;

const initialRatings: Ratings = {
  enjoyment: 3,
  productivity: 3,
  cost: 3,
  time: 3,
  energy: 3,
};

function App() {
  const [activityName, setActivityName] = useState("");
  const [activities, setActivities] = useState<Activity[]>([]);
  const [ratings, setRatings] = useState<Ratings>(initialRatings);

  return (
    <main className="dashboard">
      <h1>Decision Dashboard</h1>
      <p>What should I do?</p>

      <form
        className="activity-form"
        onSubmit={(event) => {
          event.preventDefault();
          const name = activityName.trim();
          if (!name) return;

          setActivities((currentActivities) => [
            ...currentActivities,
            { id: Date.now(), name, ...ratings },
          ]);
          setActivityName("");
          setRatings(initialRatings);
        }}
      >
        <label className="activity-name-label" htmlFor="activity-name">
          Activity
        </label>
        <input
          id="activity-name"
          type="text"
          placeholder="Enter an activity"
          value={activityName}
          onChange={(event) => setActivityName(event.target.value)}
        />

        <fieldset className="ratings-fieldset">
          <legend>Rate each from 1 (low) to 5 (high)</legend>
          <div className="ratings-grid">
            {ratingOptions.map(({ key, label }) => (
              <label className="rating-control" key={key}>
                <span className="rating-heading">
                  {label}
                  <output htmlFor={`rating-${key}`}>{ratings[key]}</output>
                </span>
                <input
                  id={`rating-${key}`}
                  type="range"
                  min="1"
                  max="5"
                  step="1"
                  value={ratings[key]}
                  onChange={(event) =>
                    setRatings((currentRatings) => ({
                      ...currentRatings,
                      [key]: Number(event.target.value),
                    }))
                  }
                />
              </label>
            ))}
          </div>
        </fieldset>

        <button type="submit" disabled={!activityName.trim()}>
          Add Activity
        </button>
      </form>

      <section className="activities-section" aria-labelledby="activities-title">
        <h2 id="activities-title">My Activities</h2>
        {activities.length === 0 ? (
          <p className="empty-state">Your activities will appear here.</p>
        ) : (
          <ul className="activity-list">
            {activities.map((activity) => (
              <li className="activity-item" key={activity.id}>
                <h3>{activity.name}</h3>
                <dl className="activity-ratings">
                  {ratingOptions.map(({ key, label }) => (
                    <div className="saved-rating" key={key}>
                      <dt>{label}</dt>
                      <dd>{activity[key]} / 5</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default App;