import { useState } from "react";
import Castle from "./components/Castle";
import { QuestionContext } from "./QuestionContext";
import { AnswerContext } from "./AnswerContext";

export default function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const handleQuestion = (e) => {
    setQuestion(e.target.value);
  };

  return (
    <div className="pb-80 py-10 gap-y-4 flex flex-col justify-center items-center min-h-screen bg-gray-800 text-white">
      <QuestionContext.Provider value={{ question, setQuestion }}>
        <AnswerContext.Provider value={{ answer, setAnswer }}>
          <p className="text-purple-300">
            Message for JSD12:
            <span className="text-yellow-300">
              {question ? question : "Waiting for a message..."}
            </span>
          </p>
          <textarea
            value={question}
            onChange={handleQuestion}
            className="bg-white text-black rounded px-2 py-1"
            placeholder="Type your message here..."
          />
          <p className="text-green-300">
            Reply from Secret Room:
            <span className="text-yellow-300">
              {answer ? answer : "Waiting for a reply..."}
            </span>
          </p>
          <Castle />
        </AnswerContext.Provider>
      </QuestionContext.Provider>
    </div>
  );
}
