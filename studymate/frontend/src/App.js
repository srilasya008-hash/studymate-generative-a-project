import React, { useState } from 'react';
import PDFUploader from './components/PDFUploader';
import QuestionInput from './components/QuestionInput';
import AnswerDisplay from './components/AnswerDisplay';
import './App.css';

function App() {
  const [context, setContext] = useState('');
  const [answer, setAnswer] = useState(null);

  return (
    <div className="App">
      <h1 className="text-3xl font-bold text-center my-4">StudyMate: AI-Powered Q&A</h1>
      <PDFUploader setContext={setContext} />
      {context && <QuestionInput context={context} setAnswer={setAnswer} />}
      {answer && <AnswerDisplay answer={answer} />}
    </div>
  );
}

export default App;