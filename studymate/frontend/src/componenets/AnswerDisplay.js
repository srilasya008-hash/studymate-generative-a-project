import React from 'react';

function AnswerDisplay({ answer }) {
  return (
    <div className="mt-4 p-4 bg-gray-100 rounded">
      <h2 className="text-xl font-semibold">Answer</h2>
      <p>{answer.answer}</p>
      <p className="text-sm text-gray-600">Confidence: {(answer.score * 100).toFixed(2)}%</p>
    </div>
  );
}

export default AnswerDisplay;