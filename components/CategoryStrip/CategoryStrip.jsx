'use client';

import Image from 'next/image';
import { FiShield, FiDroplet, FiScissors, FiSmile, FiHeart, FiSun, FiGrid, FiStar } from 'react-icons/fi';
import { categories } from './categories';
import './CategoryStrip.css';

const iconMap = {
  FiShield,
  FiDroplet,
  FiScissors,
  FiSmile,
  FiHeart,
  FiSun,
  FiGrid,
  FiStar
};

export default function CategoryStrip() {
  return (
    <div>
    {/* <section className="category-strip">
      <div className="category-strip__shell">
        <div className="category-strip__row">
          {categories.map((category, index) => {
            const Icon = iconMap[category.icon] || FiShield;
            return (
              <article key={category.name} className="category-card">
                <div className="category-card__media">
                  <Image src={category.image} alt={category.name} width={45} height={45} unoptimized />
                </div>
                <div className="category-card__meta">
                  <span className="category-card__icon">
                    <Icon size={11} />
                  </span>
                  <span className="category-card__name">{category.name}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section> */}
    </div>
  );
}
