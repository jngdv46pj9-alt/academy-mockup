import React from 'react';
import DirectionCard from './DirectionCard';
import JiuJitsuIcon from './icons/JiuJitsuIcon';
import BoxingIcon from './icons/BoxingIcon';
import GymnasticsIcon from './icons/GymnasticsIcon';

const styles = `
  .directions-section {
    width: 100%;
    background-color: #0a0a0a;
    padding: 80px 24px;
  }

  .directions-container {
    max-width: 1200px;
    margin: 0 auto;
  }

  .directions-title {
    font-size: clamp(2rem, 6vw, 3rem);
    font-weight: 700;
    text-align: center;
    color: #ffffff;
    text-transform: uppercase;
    margin-bottom: 80px;
    position: relative;
    padding-bottom: 24px;
  }

  .directions-title::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 96px;
    height: 4px;
    background: linear-gradient(to right, transparent, #FF6B00, transparent);
    margin-top: 16px;
  }

  .directions-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 32px;
  }

  @media (max-width: 768px) {
    .directions-section {
      padding: 60px 16px;
    }

    .directions-title {
      margin-bottom: 48px;
    }

    .directions-grid {
      gap: 20px;
    }
  }
`;

export default function Directions() {
  const directions = [
    {
      id: 1,
      title: 'Джиу-джитсу',
      description: 'Боевое искусство, развивающее силу, выносливость и тактическое мышление',
      icon: JiuJitsuIcon
    },
    {
      id: 2,
      title: 'Бокс',
      description: 'Классический вид единоборств для развития быстроты и координации',
      icon: BoxingIcon
    },
    {
      id: 3,
      title: 'Гимнастика',
      description: 'Развитие гибкости, баланса и красивой осанки для всех возрастов',
      icon: GymnasticsIcon
    }
  ];

  return (
    <>
      <style>{styles}</style>
      <section className="directions-section">
        <div className="directions-container">
          <h2 className="directions-title">Направления</h2>

          <div className="directions-grid">
            {directions.map((direction) => (
              <DirectionCard
                key={direction.id}
                icon={direction.icon}
                title={direction.title}
                description={direction.description}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
