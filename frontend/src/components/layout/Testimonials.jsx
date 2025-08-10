import React from 'react';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Entrepreneur',
    comment: 'Making finance easy!',
    img: 'https://randomuser.me/api/portraits/women/65.jpg',
  },
  {
    name: 'Ravi Kumar',
    role: 'Freelancer',
    comment: 'Love the intuitive dashboard!',
    img: 'https://randomuser.me/api/portraits/men/72.jpg',
  },
  {
    name: 'Anjali Mehta',
    role: 'Student',
    comment: 'Helps me stay on budget!',
    img: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    name: 'Neeraj Desai',
    role: 'Designer',
    comment: 'Clean UI and smooth experience.',
    img: 'https://randomuser.me/api/portraits/men/29.jpg',
  },
  {
    name: 'Sanya Joshi',
    role: 'Marketing Manager',
    comment: 'Exactly what I needed for expense tracking.',
    img: 'https://randomuser.me/api/portraits/women/51.jpg',
  },
  {
    name: 'Aman Verma',
    role: 'Developer',
    comment: 'Fast, smart, and helpful finance tool!',
    img: 'https://randomuser.me/api/portraits/men/41.jpg',
  },
];

export default function Testimonials() {
  const handleImageError = (e) => {
    e.target.src = `https://ui-avatars.com/api/?name=User&background=0D8ABC&color=fff`;
  };

  return (
    <section className="py-16 bg-gray-100 dark:bg-gray-800 text-center">
      <h2 className="text-3xl font-bold mb-4 text-gray-800 dark:text-white">Trusted by 1K+ users</h2>
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-6">
        {testimonials.map((t, i) => (
          <div key={i} className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <img
              src={t.img}
              alt={t.name}
              className="w-20 h-20 rounded-full mx-auto mb-4 object-cover border-2 border-teal-500"
              onError={handleImageError}
            />
            <h4 className="font-semibold text-lg text-gray-800 dark:text-white">{t.name}</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">{t.role}</p>
            <p className="mt-3 text-gray-600 dark:text-gray-300 italic">“{t.comment}”</p>
          </div>
        ))}
      </div>
    </section>
  );
}
