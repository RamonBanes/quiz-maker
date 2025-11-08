import { useState } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import api from "../api/client";

export default function QuizView() {
  const { id } = useParams();
  const [attempt, setAttempt] = useState(null);
  const [answers, setAnswers] = useState({});
  const [status, setStatus] = useState("idle");
  const [result, setResult] = useState(null);

  const { data: quiz, isLoading, error } = useQuery({
    queryKey: ["quiz", id],
    queryFn: async () => {
      const res = await api.get(`/quizzes/${id}`);
      return res.data;
    },
  });

  if (isLoading) return <p className="text-center mt-10 text-gray-500">Loading quiz...</p>;
  if (error) return <p className="text-center text-red-500 mt-10">Error loading quiz.</p>;
  if (!quiz) return <p className="text-center mt-10 text-gray-500">Quiz not found.</p>;

  async function handleStart() {
    try {
      const res = await api.post("/attempts", { quizId: quiz.id });
      setAttempt(res.data);
      setStatus("inProgress");
    } catch (err) {
      console.error(err);
      alert("Failed to start attempt.");
    }
  }

  async function handleAnswer(questionId, value) {
    try {
      setAnswers({ ...answers, [questionId]: value });
      await api.post(`/attempts/${attempt.id}/answer`, { questionId, value });
    } catch (err) {
      console.error(err);
    }
  }

  async function handleSubmit() {
    try {
      const res = await api.post(`/attempts/${attempt.id}/submit`, {});
      setResult(res.data);
      setStatus("submitted");
    } catch (err) {
      console.error(err);
      alert("Failed to submit quiz.");
    }
  }

  // IDLE STATE
  if (status === "idle") {
    return (
      <div className="flex justify-center items-start min-h-screen bg-neutral-100 py-10 px-4 md:py-16 md:px-6">
        <div className="w-full max-w-3xl bg-white border border-gray-200 rounded-2xl shadow-sm px-6 md:px-10 py-10 text-center">
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-2">
            {quiz.title}
          </h1>
          <p className="text-gray-400 text-sm mb-2">Quiz ID: {quiz.id}</p>
          <p className="text-gray-600 mb-6">{quiz.description}</p>
          <div className="flex justify-center gap-6 text-sm text-gray-500 mb-8">
            <span>⏱ {quiz.timeLimitSeconds ? `${quiz.timeLimitSeconds}s` : "No time limit"}</span>
            <span>📋 {quiz.questions?.length ?? 0} items</span>
          </div>
          <button
            onClick={handleStart}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  // IN PROGRESS
  if (status === "inProgress") {
    return (
      <div className="flex justify-center items-start min-h-screen bg-neutral-100 py-10 px-4 md:py-16 md:px-6">
        <div className="w-full max-w-3xl bg-white border border-gray-200 rounded-2xl shadow-sm px-6 md:px-10 py-8 md:py-10 transition-all duration-300">
          <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
            <h1 className="text-xl md:text-2xl font-semibold text-gray-900">
              {quiz.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span>⏱ {quiz.timeLimitSeconds ? `${quiz.timeLimitSeconds}s` : "No limit"}</span>
              <span>📋 {quiz.questions?.length ?? 0} items</span>
            </div>
          </div>

          <div className="space-y-8">
            {quiz.questions.map((q, i) => (
              <div key={q.id} className="border-b border-gray-100 pb-6">
                <p className="font-medium mb-2 text-gray-800">
                  {i + 1}. {q.prompt}
                </p>

                {q.type === "mcq" ? (
                  <div className="space-y-2">
                    {q.options?.map((opt, idx) => (
                      <label
                        key={idx}
                        className={`block p-2 border rounded cursor-pointer transition ${
                          answers[q.id] == idx
                            ? "bg-blue-100 border-blue-500"
                            : "hover:bg-gray-50"
                        }`}
                      >
                        <input
                          type="radio"
                          name={`q_${q.id}`}
                          value={idx}
                          className="mr-2"
                          onChange={(e) => handleAnswer(q.id, e.target.value)}
                        />
                        {opt}
                      </label>
                    ))}
                  </div>
                ) : (
                  <input
                    type="text"
                    placeholder="Your answer..."
                    className="mt-2 p-2 border rounded w-full text-sm focus:ring-2 focus:ring-blue-500"
                    value={answers[q.id] || ""}
                    onChange={(e) => handleAnswer(q.id, e.target.value)}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              onClick={handleSubmit}
              className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition"
            >
              Submit Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  // SUBMITTED (Result Screen)
  if (status === "submitted" && result) {
    return (
      <div className="flex justify-center items-start min-h-screen bg-neutral-100 py-10 px-4 md:py-16 md:px-6">
        <div className="w-full max-w-3xl bg-white border border-gray-200 rounded-2xl shadow-sm px-6 md:px-10 py-10 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-3">Quiz Submitted!</h1>
          <p className="text-gray-700 mb-6">
            Your Score:{" "}
            <span className="text-blue-600 font-semibold">{result.score}</span> /{" "}
            {quiz.questions.length}
          </p>
          <ul className="text-left text-gray-700 space-y-2">
            {result.details.map((d, idx) => (
              <li key={idx} className="border-b border-gray-100 pb-2">
                Question {idx + 1}:{" "}
                {d.correct ? (
                  <span className="text-green-600 font-medium">✅ Correct</span>
                ) : (
                  <span className="text-red-600 font-medium">❌ Incorrect</span>
                )}
                {d.expected && (
                  <span className="text-gray-500 ml-2 text-sm">
                    (Expected: {d.expected})
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  return null;
}