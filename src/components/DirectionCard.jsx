import React, { useState } from 'react';

const styles = `
  .direction-card {
    background-color: #1a1a1a;
    border-radius: 16px;
    padding: 32px;
    transition: all 0.3s ease;
    cursor: pointer;
    border: 2px solid transparent;
    box-shadow: none;
  }

  .direction-card:hover {
    border-color: #FF6B00;
    box-shadow: 0 0 30px rgba(255, 107, 0, 0.4);
    transform: scale(1.05);
  }

  .card-icon-wrapper {
    margin-bottom: 24px;
    display: flex;
    justify-content: center;
    transition: all 0.3s ease;
  }

  .card-icon-wrapper svg {
    transition: all 0.3s ease;
  }

  .direction-card:hover .card-icon-wrapper svg {
    color: #FF6B00;
    transform: scale(1.1);
    filter: drop-shadow(0 0 10px rgba(255, 107, 0, 0.6));
  }

  .card-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: #ffffff;
    text-align: center;
    margin-bottom: 16px;
  }

  .card-description {
    color: #888888;
    text-align: center;
    line-height: 1.6;
    font-size: 0.95rem;
  }

  .card-divider {
    margin-top: 24px;
    height: 1px;
    background: linear-gradient(to right, transparent, #FF6B00, transparent);
    opacity: 0.3;
    transition: opacity 0.3s ease;
  }

  .direction-card:hover .card-divider {
    opacity: 1;
  }

  @media (max-width: 768px) {
    .direction-card {
      padding: 24px;
    }

    .card-title {
      font-size: 1.25rem;
      margin-bottom: 12px;
    }

    .card-description {
      font-size: 0.9rem;
    }
  }
`;

export default function DirectionCard({ icon: Icon, title, description }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <>
      <style>{styles}</style>
      <div
        className="direction-card"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="card-icon-wrapper">
          <Icon width={80} height={80} color={isHovered ? '#FF6B00' : '#888888'} />
        </div>

        <h3 className="card-title">{title}</h3>

        <p className="card-description">{description}</p>

        <div className="card-divider"></div>
      </div>
    </>
  );
}
