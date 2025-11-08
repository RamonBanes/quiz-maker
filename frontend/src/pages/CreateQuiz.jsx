import { useState } from "react";
import api from "../api/client";

export default function CreateQuiz() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [timeLimit, setTimeLimit] = useState("");
  const [isPublished, setIsPublished] = useState(true);
  const [questions, setQuestions] = useState([]);
  const [status, setStatus] = useState("");
  const [createdQuizId, setCreatedQuizId] = useState(null);

  const addQuestion = (type = "mcq") => {
    setQuestions([
      ...questions,
      {
        type,
        prompt: "",
        options: type === "mcq" ? ["", ""] : [],
        correctAnswer: "",
      },
    ]);
  };

  const updateQuestion = (index, key, value) => {
    const updated = [...questions];
    updated[index][key] = value;
    setQuestions(updated);
  };

  const updateChoice = (qIndex, cIndex, value) => {
    const updated = [...questions];
    updated[qIndex].options[cIndex] = value;
    setQuestions(updated);
  };

  const addChoice = (qIndex) => {
    const updated = [...questions];
    updated[qIndex].options.push("");
    setQuestions(updated);
  };

  // Submit
  const handleSubmit = async () => {
    if (status === "saving") return;

    // Validations
    if (!title.trim()) {
      alert("Please enter a quiz title.");
      return;
    }

    if (questions.length < 2) {
      alert("Please add at least two questions before saving.");
      return;
    }

    const incomplete = questions.some(
      (q) =>
        !q.prompt.trim() ||
        (q.type === "mcq" && q.options.some((opt) => !opt.trim())) ||
        !q.correctAnswer.trim()
    );

    if (incomplete) {
      alert("Please complete all questions and provide correct answers.");
      return;
    }

    try {
      setStatus("saving");

      // Create new quiz
      let quizId = createdQuizId;
      if (!quizId) {
        const quizRes = await api.post("/quizzes", {
          title,
          description,
          timeLimitSeconds: Number(timeLimit) || null,
          isPublished,
        });
        quizId = quizRes.data.id;
        setCreatedQuizId(quizId);
      }

      // Add each question
      for (const q of questions) {
        await api.post(`/quizzes/${quizId}/questions`, q);
      }

      setStatus("success");

      setTimeout(() => {
        window.location.href = "/";
      }, 2000);
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <div className="flex justify-center items-start min-h-screen bg-neutral-100 py-10 px-4 md:py-14 md:px-6">
      <div className="w-full max-w-3xl bg-white border border-neutral-200 rounded-2xl shadow-sm px-6 md:px-10 py-8 md:py-10 transition-all duration-300">
        <h1 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-2">
          Create New Quiz
        </h1>
        <p className="text-neutral-500 mb-8 text-sm">
          Build a quiz with multiple choice or short answer questions. Each quiz must contain{" "}
          <span className="font-medium text-neutral-800">at least two questions</span>.
        </p>

        {/* Quiz Info Section */}
        <div className="space-y-6 border-b border-neutral-200 pb-8 mb-10">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Name of the quiz"
              className="w-full border border-neutral-300 rounded-lg p-3 text-neutral-800 focus:outline-none focus:ring-2 focus:ring-neutral-800 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief summary of this quiz"
              className="w-full border border-neutral-300 rounded-lg p-3 h-24 resize-none text-neutral-800 focus:outline-none focus:ring-2 focus:ring-neutral-800 focus:border-transparent"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="flex-1 w-full">
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Time Limit (seconds)
              </label>
              <input
                type="number"
                value={timeLimit}
                onChange={(e) => setTimeLimit(e.target.value)}
                placeholder="Optional"
                className="w-full border border-neutral-300 rounded-lg p-3 text-neutral-800 focus:outline-none focus:ring-2 focus:ring-neutral-800 focus:border-transparent"
              />
            </div>

            <div className="flex items-center gap-2 mt-3 sm:mt-8">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
                className="h-4 w-4 accent-neutral-900"
              />
              <span className="text-sm text-neutral-700 font-medium">
                Published
              </span>
            </div>
          </div>
        </div>

        {/* Questions */}
        <div className="mb-10">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-neutral-900">Questions</h2>
          </div>

          {questions.length === 0 && (
            <p className="text-neutral-500 text-sm mb-6">
              No questions yet. Add your first one below.
            </p>
          )}

          <div className="space-y-6">
            {questions.map((q, index) => (
              <div
                key={index}
                className="bg-neutral-50 border border-neutral-200 rounded-xl p-5 shadow-sm"
              >
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-neutral-800 font-medium">
                    Question {index + 1} ({q.type.toUpperCase()})
                  </h3>
                  <button
                    onClick={() =>
                      setQuestions(questions.filter((_, i) => i !== index))
                    }
                    className="text-sm text-red-500 hover:text-red-700"
                  >
                    <span className="text-base leading-none">✕</span>
                  </button>
                </div>

                <input
                  type="text"
                  placeholder="Enter question prompt..."
                  value={q.prompt}
                  onChange={(e) =>
                    updateQuestion(index, "prompt", e.target.value)
                  }
                  className="w-full border border-neutral-300 rounded-lg p-3 mb-3 text-neutral-800 focus:outline-none focus:ring-2 focus:ring-neutral-800 focus:border-transparent"
                />

                {q.type === "mcq" && (
                  <>
                    {q.options.map((opt, i) => (
                      <div key={i} className="flex gap-2 items-center mb-2">
                        <input
                          type="text"
                          placeholder={`Choice ${i + 1}`}
                          value={opt}
                          onChange={(e) =>
                            updateChoice(index, i, e.target.value)
                          }
                          className="flex-1 border border-neutral-300 rounded-lg p-3 text-neutral-800 focus:outline-none focus:ring-2 focus:ring-neutral-800 focus:border-transparent"
                        />
                        <button
                          onClick={() => {
                            const updated = [...questions];
                            updated[index].options.splice(i, 1);
                            setQuestions(updated);
                          }}
                          className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded transition"
                        >
                          <span className="text-base leading-none">🗑️</span>
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={() => addChoice(index)}
                      className="text-sm text-neutral-600 hover:text-neutral-900 mt-1"
                    >
                      + Add Option
                    </button>

                    <input
                      type="text"
                      placeholder="Correct answer index or text"
                      value={q.correctAnswer}
                      onChange={(e) =>
                        updateQuestion(index, "correctAnswer", e.target.value)
                      }
                      className="w-full border border-neutral-300 rounded-lg p-3 mt-3 text-neutral-800 focus:outline-none focus:ring-2 focus:ring-neutral-800 focus:border-transparent"
                    />
                  </>
                )}

                {q.type === "short" && (
                  <input
                    type="text"
                    placeholder="Correct short answer"
                    value={q.correctAnswer}
                    onChange={(e) =>
                      updateQuestion(index, "correctAnswer", e.target.value)
                    }
                    className="w-full border border-neutral-300 rounded-lg p-3 mt-3 text-neutral-800 focus:outline-none focus:ring-2 focus:ring-neutral-800 focus:border-transparent"
                  />
                )}
              </div>
            ))}
          </div>

          {/* Add questions */}
          <div className="flex flex-wrap gap-4 mt-8">
            <button
              onClick={() => addQuestion("mcq")}
              className="bg-neutral-700 text-white px-5 py-2 rounded-lg hover:bg-neutral-800 transition"
            >
              + Add MCQ
            </button>
            <button
              onClick={() => addQuestion("short")}
              className="bg-neutral-700 text-white px-5 py-2 rounded-lg hover:bg-neutral-800 transition"
            >
              + Add Short Answer
            </button>
          </div>
        </div>

        {/* Save quiz */}
        <div className="border-t border-neutral-200 pt-6">
          <button
            onClick={handleSubmit}
            disabled={status === "saving"}
            className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-neutral-800 transition"
          >
            {status === "saving" ? "Saving..." : "Save Quiz"}
          </button>

          {status === "success" && (
            <p className="mt-4 text-green-600 font-medium text-center transition-opacity duration-500">
              Quiz created successfully! ID: {createdQuizId}. Redirecting...
            </p>
          )}
          {status === "error" && (
            <p className="mt-4 text-red-600 font-medium text-center">
              Something went wrong. Check console.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}