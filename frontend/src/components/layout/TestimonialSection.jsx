
import React from 'react';
import financeHero from '../../assets/finance-hero.svg';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Entrepreneur',
    comment: 'Making finance easy!',
    img: financeHero,
  },
  {
    name: 'Ravi Kumar',
    role: 'Freelancer',
    comment: 'Love the intuitive dashboard',
    img: financeHero,
  },
  {
    name: 'Anjali Mehta',
    role: 'Student',
    comment: 'Helps me stay on budget',
    img: financeHero,
  },
];

export default function Testimonials() {
  const handleImageError = (e) => {
    e.target.src = financeHero;
  };

  return (
    <section className="py-16 bg-gray-100 dark:bg-gray-800 text-center">
      <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
        Trusted by 1K+ users
      </h2>
      <div className="max-w-5xl mx-auto grid sm:grid-cols-1 md:grid-cols-3 gap-8 px-6">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-md transition-transform hover:scale-105"
          >
            <img
              src={t.img}
              alt={t.name}
              className="w-16 h-16 rounded-full mx-auto mb-4"
              onError={handleImageError}
            />
            <h4 className="font-semibold text-gray-800 dark:text-white">{t.name}</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">{t.role}</p>
            <p className="mt-3 text-gray-600 dark:text-gray-300">{t.comment}</p>
          </div>
        ))}
      </div>
    </section>
  );
}