import React, { useState } from 'react';
import axios from 'axios';

function QuestionInput({ context, setAnswer }) {
  const [question, setQuestion] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!question.trim()) {
      setError('Please enter a question');
      return;
    }

    try {
      const response = await axios.post('/ask_question/', {
        question,
        context,
      });
      setAnswer(response.data);
      setError('');
    } catch (err) {
      setError('Error fetching answer: ' + err.message);
    }
  };

  return (
    <div className="mb-4">
      <label className="block text-lg font-medium mb-2">Ask a Question</label>
      <input
        type="text"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        className="w-full p-2 border rounded mb-2"
        placeholder="e.g., What is the main topic of the document?"
      />
      <button
        onClick={handleSubmit}
        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
      >
        Submit
      </button>
      {error && <p className="text-red-500 mt-2">{error}</p>}
    </div>
  );
}

export default QuestionInput;