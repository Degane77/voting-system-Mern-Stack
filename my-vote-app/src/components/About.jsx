import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-amber-50 py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-red-900 mb-4 text-center">
          About Our Voting System
        </h1>

        <p className="text-red-800 text-md leading-relaxed mb-6">
          Our <strong className="text-yellow-400">Online Voting System</strong> is designed to bring transparency,
          accessibility, and efficiency to elections in any organization — whether it's a school, university, company, or community.
        </p>

        <h2 className="text-xl font-semibold text-red-800 mb-2">🌟 Key Features:</h2>
        <ul className="list-disc list-inside text-red-700 space-y-2 mb-6">
          <li>🧑‍💼 Voter and Admin Roles</li>
          <li>🗳️ Secure One-Time Voting</li>
          <li>📊 Real-Time Results Display</li>
          <li>🔒 Encrypted Authentication</li>
          <li>📁 Candidate Images and Descriptions</li>
          <li>📈 Easy-to-use Frontend with React + Vite</li>
        </ul>

        <p className="text-red-800 mb-6">
          This system was built using the <span className="font-semibold text-yellow-400">MERN stack</span>:
          <strong> MongoDB</strong> for the database, <strong>Express</strong> and <strong>Node.js</strong> for the backend,
          and <strong>React + Vite</strong> for the frontend.
        </p>

        <div className="bg-yellow-100 p-4 rounded-lg text-red-900 text-sm">
          ✅ This project supports fair, fast, and digital elections. Whether you're managing a small group or a large community,
          our goal is to empower every vote to count.
        </div>
      </div>
    </div>
  );
};

export default About;
