import React from 'react';

const FAQ = () => {
  const faqs = [
    {
      question: "🗳️ How do I vote?",
      answer:
        "First, you must register and log in. Then go to the 'Vote' page, choose your preferred candidate, and submit your vote. You can only vote once.",
    },
    {
      question: "🔐 Is my vote secure?",
      answer:
        "Yes, your vote is encrypted and stored securely. Each voter is allowed to vote only one time and cannot vote again.",
    },
    {
      question: "👥 Can I see the results after voting?",
      answer:
        "Absolutely. After you've voted, you can navigate to the 'Results' page to view live updates of voting results.",
    },
    {
      question: "🧑‍💼 What if I'm an admin?",
      answer:
        "Admins have access to manage candidates, monitor results, and manage users. If your role is admin, you’ll see an extra dashboard.",
    },
    {
      question: "📱 Can I vote using my phone?",
      answer:
        "Yes! This system is fully responsive and works well on mobile, tablet, and desktop devices.",
    },
  ];

  return (
    <div className="min-h-screen bg-amber-50 py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white p-8 shadow-lg rounded-2xl">
        <h1 className="text-3xl font-bold text-red-900 mb-6 text-center">
          Frequently Asked Questions
        </h1>
        <div className="space-y-6">
          {faqs.map((item, index) => (
            <div key={index} className="bg-yellow-100 p-4 rounded-lg shadow-sm">
              <h2 className="text-lg font-semibold text-red-800">{item.question}</h2>
              <p className="text-red-700 mt-1">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
