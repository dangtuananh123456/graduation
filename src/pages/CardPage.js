// src/pages/CardPage.js
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { people } from "../data/people";

const MY_PHOTO = "/images/me.jpg";
// Optional: you can later replace this with dynamic images per person
const FRIEND_PLACEHOLDER = "/images/default.jpg";

function CardPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const person = people.find((p) => p.id === id);

  if (!person) {
    return (
      <div className="page page-card">
        <div className="card-wrapper">
          <div className="card-not-found glass-card">
            <h2>Oops! Card not found</h2>
            <p>
              The link might be incorrect or this person is not in the
              graduation list.
            </p>
            <button className="primary-button" onClick={() => navigate("/")}>
              Back to search
            </button>
          </div>
        </div>
      </div>
    );
  }

   const handleFriendImageError = (e) => {
    e.target.src = FRIEND_PLACEHOLDER;
  };

  return (
    <div className="page page-card">
      <div className="card-wrapper">
        <div className="card-container glass-card fade-in-up">
          {/* Decorative gradient halo */}
          <div className="card-glow" />

          {/* My photo - top left */}
          <div className="photo-wrapper photo-me">
            <img
              src={person.id ? `/images/${person.id}.jpg` : FRIEND_PLACEHOLDER}
              alt={person.name}
              className="photo"
              onError={handleFriendImageError}
            />
          </div>

          {/* Friend photo - bottom right */}
          <div className="photo-wrapper photo-friend">
            <img src={MY_PHOTO} alt="Me" className="photo" />
          </div>

          {/* Main content */}
          <div className="card-content">
            {/* ⭐ Event info block */}
            <div className="card-event">
              <div className="card-event-pill">
                🎓 Graduation Ceremony
              </div>
              <div className="card-event-time">
                08:00 AM · Saturday · November 29, 2025
              </div>
              <div className="card-event-place">
                <span>Lecture Hall 1, Campus 1</span>
                <span>227 Nguyen Van Cu Street, Ward 4, District 5, Ho Chi Minh City</span>
              </div>
            </div>
            <p className="card-subtitle">To</p>
            <h1 className="card-name">{person.name}</h1>

            <div className="card-message">
              {person.message.split("\n").map((line, idx) => (
                <p key={idx}>{line}</p>
              ))}
            </div>

            <div className="card-footer">
              <span className="card-signature">— From me, with love 💌</span>
              <button
                className="secondary-button"
                onClick={() => navigate("/")}
              >
                Back to search
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CardPage;
