import { Link } from "react-router-dom";

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar - Half Screen */}
      <aside className="w-1/2 bg-gradient-to-br from-indigo-600 to-indigo-800 flex flex-col items-center justify-center p-6">
        <div className="text-center">
          <Link to="/" className="text-5xl font-bold text-white block mb-4">QuizForge</Link>
          <p className="text-indigo-100 text-lg">Master your knowledge with interactive quizzes</p>
        </div>
      </aside>

      {/* Main Content - Half Screen */}
      <div className="w-1/2 flex items-center justify-center p-6">
        {children}
      </div>
    </div>
  );
}
