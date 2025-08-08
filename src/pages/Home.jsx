import React, { useState } from 'react';
import CareerPlan from '../models/CareerPlan';
import Learn from '../models/Learn';
export default function Home() {
  const [active, setActive] = useState('Learn');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showLearn, setShowLearn] = useState(false);

  const flashCards = {
    Learn: {
      title: 'Career Talks by Experts',
      description: 'Conventional Career guidance works on a Counseling model. Wherein, a Counselor or a panel provides information about various Careers. Since the information is secondary, this model is obsolete in todays Google driven world. /nLifePage is a platform where you can learn about Careers from the people who are actually doing it. We have 1200+ Career Talks by Experts from 1000+ Careers. These Career Talks are in the form of Videos, Audio and Text. You can watch, listen or read about any Career you want to know about.',
      image:'learn.webp'
    },
    Assess: {
      title: 'Self Assessment',
      description: 'Career Counselors and Psychometric tests look within you to find your interests. But, how can they discover it, if you have never been exposed to what will be best for you? Using LifePage, you tell us how much you like what you have understood about a Career. Our algorithm calculates a Dream Index which indicates your chance of success in that Career. Watching any Career Talk on the App is free and Self Assessment on any Career Talk is just ? 100 ($ 1.4).',
      image: 'assess.webp',
    },
    Evaluate: {
      title: 'Dream Index Report',
      description: 'People around you, wish you well and if you do not take control of your own life then they will end up taking Career decisions for you. Using LifePage, you can take control. Just take a good look at your Dream Index Report and you will yourself know what is good for you. LifePage is an amazing tool for self introspection with 1,40,000+ users around the world.',
      image: 'evaluate.webp',
    },
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="flex flex-col items-center text-center py-16 px-4 sm:px-6 bg-gradient-to-b from-indigo-600 to-blue-500 text-white">
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold mb-4 sm:mb-6">Career Counselling 2.0</h1>
        <p className="text-lg sm:text-xl md:text-2xl mb-6 sm:mb-8">Learn → Assess → Evaluate</p>

        <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0 w-full max-w-sm sm:max-w-none">
          <a href="#" className="bg-black text-white py-3 px-6 rounded-lg font-semibold text-center hover:bg-gray-800 transition">
            Download on App Store
          </a>
          <a href="#" className="bg-black text-white py-3 px-6 rounded-lg font-semibold text-center hover:bg-gray-800 transition">
            Get it on Google Play
          </a>
        </div>
      </section>

      {/* Flashcard Tabs */}
      <section className="py-10 px-4 sm:px-6 text-center">
        <div className="flex justify-center space-x-4 mb-6">
          {['Learn', 'Assess', 'Evaluate'].map((item) => (
            <button
              key={item}
              onClick={() => setActive(item)}
              className={`px-4 py-2 rounded-full font-medium transition ${
                active === item
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Flashcard Content */}
        <div className="max-w-xl mx-auto bg-white rounded-lg shadow p-6 text-left">
          <h3 className="text-xl sm:text-2xl font-bold mb-2">{flashCards[active].title}</h3>
          <p className="text-gray-700 text-sm sm:text-base">{flashCards[active].description}</p>
          {flashCards[active].image && (
            <img
                src={flashCards[active].image}
                alt={flashCards[active].title}
                className="mt-4 rounded-md w-full object-cover"
            />
            )}

        </div>
      </section>

      {/* Feature Grid (optional for additional info) */}
      <section className="py-16 px-4 sm:px-6 md:px-20 cursor-pointer">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition" onClick={() => setIsModalOpen(true)}>
            <h3 className="text-xl sm:text-2xl font-semibold mb-2">Live Sessions</h3>
            <p className="text-sm sm:text-base">Interact with mentors and get real-time advice.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-xl sm:text-2xl font-semibold mb-2">Video Library</h3>
            <p className="text-sm sm:text-base">Explore 1200+ career talk videos.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition" onClick={() => setShowLearn(true)}>
            <h3 className="text-xl sm:text-2xl font-semibold mb-2">Free Assessments</h3>
            <p className="text-sm sm:text-base">Try out tools to discover your passions.</p>
          </div>
        </div>
      </section>
      <CareerPlan show={isModalOpen} onHide={() => setIsModalOpen(false)} />
      <Learn show={showLearn} onHide={() => setShowLearn(false)} />
      {/* Footer */}
    </div>
  );
}
