import React from "react";

import { useState } from "react";

export default function Scan() {
  const [image, setImage] = useState(null);
  const [emotion, setEmotion] = useState("");

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) setImage(URL.createObjectURL(file));
  };

  const handleDetect = () => {
    const emotions = ["Happy", "Sad", "Angry", "Surprised", "Neutral"];
    const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
    setEmotion(randomEmotion);
  };

  return (
    <div className="flex flex-col items-center text-center mt-10">
      <h1 className="text-3xl font-bold mb-6 text-blue-400">Scan Emotion</h1>
      <input type="file" accept="image/*" onChange={handleUpload} className="mb-4" />
      {image && <img src={image} alt="preview" className="w-64 rounded-lg border border-gray-600 mb-4" />}
      <button
        onClick={handleDetect}
        className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-xl border border-gray-600"
      >
        Detect Emotion
      </button>
      {emotion && <h3 className="text-xl mt-6">Detected Emotion: <b className="text-blue-400">{emotion}</b></h3>}
    </div>
  );
}
