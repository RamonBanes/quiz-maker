import { Link, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-xl sm:text-2xl font-semibold">
            <Link to="/">Quiz Maker</Link>
          </h1>
          <nav className="space-x-4 text-sm sm:text-base">
            <Link to="/" className="hover:text-blue-600">Quizzes</Link>
            <Link to="/create" className="hover:text-blue-600">Create Quiz</Link>
          </nav>
        </div>
      </header>

      {/* Main */}
      <main className="flex-grow flex justify-center px-2 sm:px-4 py-6 sm:py-8">
        <div className="w-full max-w-5xl">
          <Outlet />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t text-center py-4 text-xs sm:text-sm text-gray-500 mt-auto">
        © {new Date().getFullYear()} Ram Quiz Maker. All rights reserved.
      </footer>
    </div>
  );
}