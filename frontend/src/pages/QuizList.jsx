import { useEffect, useState } from "react";
import api from "../api/client";
import { Link } from "react-router-dom";

export default function QuizList() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchQuizzes() {
      try {
        const res = await api.get("/quizzes");
        setQuizzes(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchQuizzes();
  }, []);

  if (loading) return <p>Loading quizzes...</p>;

  return (
    <div>
      <h1 className="text-xl font-bold text-neutral-900 mt-6 mb-6">Available Quizzes</h1>
      {quizzes.length === 0 ? (
        <p className="text-gray-500">No quizzes yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quizzes.map((quiz) => (
            <Link
                to={`/quiz/${quiz.id}`}
                key={quiz.id}
                className="block bg-white rounded-2xl shadow hover:shadow-md transition p-5 border border-gray-100 hover:border-blue-400 w-full"
            >
              <h3 className="text-lg font-semibold text-blue-700">
                {quiz.title}
              </h3>
              <p className="text-gray-600 mt-1 text-sm line-clamp-2">
                {quiz.description}
              </p>
              <p className="text-xs text-gray-400 mt-1">Quiz ID: {quiz.id}</p>
              <div className="mt-3 text-xs text-gray-400">
                ⏱ {quiz.timeLimitSeconds ?? 0}s
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}