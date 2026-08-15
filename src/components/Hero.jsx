import React from 'react';
import TargetIcon from './icons/TargetIcon';

const styles = `
  .hero-section {
    min-height: 100vh;
    width: 100%;
    background: linear-gradient(to bottom right, #0a0a0a, #0a0a0a, #3d1a1a);
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
  }

  .hero-icon-top {
    position: absolute;
    top: 40px;
    right: 40px;
    opacity: 0.2;
  }

  .hero-icon-bottom {
    position: absolute;
    bottom: 80px;
    left: 40px;
    opacity: 0.15;
  }

  .hero-content {
    position: relative;
    z-index: 10;
    text-align: center;
    max-width: 900px;
    padding: 24px 32px;
  }

  .hero-title {
    font-size: clamp(2.5rem, 8vw, 4rem);
    font-weight: 700;
    text-transform: uppercase;
    color: #ffffff;
    margin-bottom: 24px;
    line-height: 1.2;
    letter-spacing: 0.05em;
  }

  .hero-subtitle {
    font-size: clamp(1rem, 3vw, 1.25rem);
    color: #888888;
    margin-bottom: 48px;
    font-weight: 300;
    line-height: 1.6;
  }

  .hero-buttons {
    display: flex;
    flex-direction: row;
    gap: 24px;
    justify-content: center;
    flex-wrap: wrap;
  }

  .btn-primary {
    background-color: #FF6B00;
    color: #000000;
    font-weight: 700;
    padding: 16px 32px;
    border-radius: 8px;
    font-size: 1rem;
    border: none;
    cursor: pointer;
    transition: all 0.3s ease;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .btn-primary:hover {
    background-color: #e55a00;
    transform: scale(1.05);
  }

  .btn-secondary {
    border: 2px solid #ffffff;
    color: #ffffff;
    background-color: transparent;
    font-weight: 700;
    padding: 16px 32px;
    border-radius: 8px;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.3s ease;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .btn-secondary:hover {
    background-color: #ffffff;
    color: #0a0a0a;
    transform: scale(1.05);
  }

  @media (max-width: 768px) {
    .hero-section {
      min-height: auto;
      padding: 60px 20px;
    }

    .hero-content {
      padding: 20px 16px;
    }

    .hero-title {
      margin-bottom: 16px;
    }

    .hero-subtitle {
      margin-bottom: 32px;
    }

    .hero-buttons {
      flex-direction: column;
      gap: 16px;
    }

    .hero-icon-top, .hero-icon-bottom {
      display: none;
    }
  }
`;

export default function Hero() {
  return (
    <>
      <style>{styles}</style>
      <section className="hero-section">
        <div className="hero-icon-top">
          <TargetIcon width={200} height={200} />
        </div>
        <div className="hero-icon-bottom">
          <TargetIcon width={150} height={150} />
        </div>

        <div className="hero-content">
          <h1 className="hero-title">Спортивный центр ACADEMY</h1>
          
          <p className="hero-subtitle">
            Единоборства и гимнастика для детей и взрослых в Томске
          </p>

          <div className="hero-buttons">
            <button className="btn-primary">Записаться на пробное</button>
            <button className="btn-secondary">Позвонить</button>
          </div>
        </div>
      </section>
    </>
  );
}
