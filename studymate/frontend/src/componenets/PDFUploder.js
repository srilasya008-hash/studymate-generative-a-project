import React, { useState } from 'react';
import axios from 'axios';

function PDFUploader({ setContext }) {
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a PDF file');
      return;
    }
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post('/upload_pdf/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setContext(response.data.context);
      setError('');
    } catch (err) {
      setError('Error uploading PDF: ' + err.message);
    }
  };

  return (
    <div className="mb-4">
      <label className="block text-lg font-medium mb-2">Upload PDF</label>
      <input
        type="file"
        accept="application/pdf"
        onChange={handleFileChange}
        className="mb-2 p-2 border rounded"
      />
      <button
        onClick={handleUpload}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Upload
      </button>
      {error && <p className="text-red-500 mt-2">{error}</p>}
    </div>
  );
}

export default PDFUploader;