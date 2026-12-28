import { useState } from "react";
import type { Activity } from "./types";
import "./App.css";

const ratingOptions = [
  { key: "enjoyment", label: "Enjoyment", inverse: false },
  { key: "productivity", label: "Productivity", inverse: false },
  { key: "cost", label: "Cost", inverse: true },
  { key: "time", label: "Time required", inverse: true },
  { key: "energy", label: "Energy required", inverse: true },
] as const;

const priorityOptions = [
  { key: "productivity", label: "Productivity" },
  { key: "enjoyment", label: "Enjoyment" },
  { key: "cost", label: "Low cost" },
  { key: "time", label: "Low time" },
  { key: "energy", label: "Low energy" },
] as const;

type RatingKey = (typeof ratingOptions)[number]["key"];
type Ratings = Pick<Activity, RatingKey>;
type Priorities = Record<RatingKey, number>;

const initialRatings: Ratings = {
  enjoyment: 5,
  productivity: 5,
  cost: 5,
  time: 5,
  energy: 5,
};

const initialPriorities: Priorities = {
  productivity: 80,
  enjoyment: 60,
  cost: 90,
  time: 70,
  energy: 50,
};

function getFitScore(activity: Activity, key: RatingKey) {
  const rating = activity[key];
  const option = ratingOptions.find((item) => item.key === key);
  return option?.inverse ? 11 - rating : rating;
}

function getMatch(activity: Activity, priorities: Priorities) {
  const totalPriority = priorityOptions.reduce(
    (total, { key }) => total + priorities[key],
    0,
  );

  if (totalPriority === 0) {
    const averageFit =
      priorityOptions.reduce(
        (total, { key }) => total + getFitScore(activity, key),
        0,
      ) / priorityOptions.length;
    return Math.round(averageFit * 10);
  }

  const weightedFit = priorityOptions.reduce(
    (total, { key }) => total + getFitScore(activity, key) * priorities[key],
    0,
  );

  return Math.round((weightedFit / (totalPriority * 10)) * 100);
}

function App() {
  const [activityName, setActivityName] = useState("");
  const [activities, setActivities] = useState<Activity[]>([]);
  const [ratings, setRatings] = useState<Ratings>({ ...initialRatings });
  const [priorities, setPriorities] = useState<Priorities>({
    ...initialPriorities,
  });

  const rankedActivities = activities
    .map((activity) => ({ ...activity, match: getMatch(activity, priorities) }))
    .sort((first, second) => second.match - first.match);
  const recommendation = rankedActivities[0];

  function addActivity(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = activityName.trim();
    if (!name) return;

    setActivities((currentActivities) => [
      ...currentActivities,
      { id: Date.now(), name, ...ratings },
    ]);
    setActivityName("");
    setRatings({ ...initialRatings });
  }

  function removeActivity(id: number) {
    setActivities((currentActivities) =>
      currentActivities.filter((activity) => activity.id !== id),
    );
  }

  return (
    <main className="dashboard">
      <header className="page-header">
        <div className="brand-mark" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="eyebrow">PERSONAL DECISION TOOL</span>
        <h1>what to do next?</h1>
        <p>weigh your options and find what feels right for right now.</p>
      </header>

      <div className="workspace">
        <section className="panel activity-panel" aria-labelledby="add-title">
          <div className="section-heading">
            <div className="step-number">01</div>
            <div>
              <h2 id="add-title">Add your options</h2>
              <p>Rate each activity from 1 to 10.</p>
            </div>
          </div>

          <form className="activity-form" onSubmit={addActivity}>
            <label className="field-label" htmlFor="activity-name">
              Activity name
            </label>
            <input
              id="activity-name"
              type="text"
              placeholder="e.g. Go to the gym"
              value={activityName}
              onChange={(event) => setActivityName(event.target.value)}
            />

            <fieldset className="ratings-fieldset">
              <legend>Your ratings</legend>
              <div className="ratings-grid">
                {ratingOptions.map(({ key, label, inverse }) => (
                  <label className="rating-control" key={key}>
                    <span className="rating-heading">
                      <span>
                        {label}
                        {inverse && (
                          <span className="rating-hint"> · less is better</span>
                        )}
                      </span>
                      <output htmlFor={`rating-${key}`}>{ratings[key]}</output>
                    </span>
                    <input
                      id={`rating-${key}`}
                      type="range"
                      min="1"
                      max="10"
                      step="1"
                      value={ratings[key]}
                      style={{
                        background: `linear-gradient(to right, var(--accent) 0%, var(--accent) ${
                          ((ratings[key] - 1) / 9) * 100
                        }%, var(--track) ${
                          ((ratings[key] - 1) / 9) * 100
                        }%, var(--track) 100%)`,
                      }}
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

            <button
              className="primary-button"
              type="submit"
              disabled={!activityName.trim()}
            >
              <span aria-hidden="true">+</span> Add activity
            </button>
          </form>
        </section>

        <section className="panel priorities-panel" aria-labelledby="priority-title">
          <div className="section-heading">
            <div className="step-number">02</div>
            <div>
              <h2 id="priority-title">What matters to you right now?</h2>
              <p>Give more weight to what you need today.</p>
            </div>
          </div>

          <div className="priorities-list">
            {priorityOptions.map(({ key, label }) => (
              <label className="priority-control" key={key}>
                <span className="priority-heading">
                  <span>{label}</span>
                  <output htmlFor={`priority-${key}`}>
                    {priorities[key]}%
                  </output>
                </span>
                <input
                  id={`priority-${key}`}
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={priorities[key]}
                  style={{
                    background: `linear-gradient(to right, var(--accent) 0%, var(--accent) ${
                      priorities[key]
                    }%, var(--track) ${
                      priorities[key]
                    }%, var(--track) 100%)`,
                  }}
                  onChange={(event) =>
                    setPriorities((currentPriorities) => ({
                      ...currentPriorities,
                      [key]: Number(event.target.value),
                    }))
                  }
                />
              </label>
            ))}
          </div>
          <p className="priority-note">
            Sliders work independently — set any combination that feels right.
          </p>
        </section>
      </div>

      <section className="recommendation-section" aria-labelledby="results-title">
        <div className="results-heading">
          <div>
            <span className="eyebrow">YOUR DECISION</span>
            <h2 id="results-title">The best fit</h2>
          </div>
          <span className="option-count">
            {activities.length} {activities.length === 1 ? "option" : "options"}
          </span>
        </div>

        {!recommendation ? (
          <div className="empty-recommendation">
            <span className="empty-icon" aria-hidden="true">
              ✳
            </span>
            <h3>Your next move is waiting.</h3>
            <p>Add at least one activity to see your personalized recommendation.</p>
          </div>
        ) : (
          <>
            <article className="winner-card">
              <div className="winner-topline">
                <span className="winner-label">
                  <span aria-hidden="true">✦</span> TOP RECOMMENDATION
                </span>
                <span className="match-badge">{recommendation.match}% match</span>
              </div>
              <h3>{recommendation.name}</h3>
              <p className="winner-description">
                This option lines up best with what matters to you right now.
              </p>

              <div className="score-divider" />
              <div className="score-heading">
                <h4>Why it fits</h4>
                <span>Fit score out of 10</span>
              </div>
              <div className="score-grid">
                {ratingOptions.map(({ key, label }) => {
                  const score = getFitScore(recommendation, key);
                  return (
                    <div className="score-item" key={key}>
                      <div className="score-item-heading">
                        <span>{label}</span>
                        <strong>{score}/10</strong>
                      </div>
                      <div
                        className="score-track"
                        role="meter"
                        aria-label={`${label} fit`}
                        aria-valuemin={0}
                        aria-valuemax={10}
                        aria-valuenow={score}
                      >
                        <span style={{ width: `${score * 10}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="score-footnote">
                For cost, time, and energy, a higher fit score means less effort
                or expense.
              </p>
            </article>

            <section className="options-section" aria-labelledby="options-title">
              <div className="options-heading">
                <h3 id="options-title">All your options</h3>
                <span>Sorted by match</span>
              </div>
              <ul className="option-list">
                {rankedActivities.map((activity, index) => (
                  <li className="option-row" key={activity.id}>
                    <span className="option-rank">
                      {index === 0 ? "✦" : String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="option-name">{activity.name}</span>
                    <span className="option-match">{activity.match}%</span>
                    <button
                      className="remove-button"
                      type="button"
                      aria-label={`Remove ${activity.name}`}
                      onClick={() => removeActivity(activity.id)}
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}
      </section>

      <footer className="page-footer">
        a little clarity can change the whole day!
      </footer>
    </main>
  );
}

export default App;
