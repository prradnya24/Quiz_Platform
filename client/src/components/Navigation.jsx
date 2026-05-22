import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { removeToken } from "../utils/auth";

export default function Navigation({ children }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const user = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('user') || 'null') : null;

  const handleLogout = () => {
    removeToken();
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex bg-gray-50 text-gray-800">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-20 w-64 transform bg-white border-r transition-transform duration-200 ease-in-out md:static md:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'} md:shadow-none shadow-lg text-gray-700`}>
        <div className="h-16 flex items-center px-4 border-b">
          <Link to="/dashboard" className="text-2xl font-bold text-indigo-600">QuizForge</Link>
        </div>
        <nav className="p-4 space-y-1">
          <Link to="/dashboard" className="block px-3 py-2 rounded text-gray-600 hover:bg-indigo-50 hover:text-indigo-700">Dashboard</Link>
          <Link to="/quizzes" className="block px-3 py-2 rounded text-gray-600 hover:bg-indigo-50 hover:text-indigo-700">Quizzes</Link>
          <Link to="/results" className="block px-3 py-2 rounded text-gray-600 hover:bg-indigo-50 hover:text-indigo-700">My Results</Link>
          {user?.role === 'admin' && (
            <Link to="/admin/quiz-form" className="block px-3 py-2 rounded text-gray-600 hover:bg-indigo-50 hover:text-indigo-700">Create Quiz</Link>
          )}
        </nav>
        <div className="mt-auto p-4 border-t">
          {user ? (
            <button onClick={handleLogout} className="w-full text-left px-3 py-2 rounded hover:bg-red-50 text-red-600">Logout</button>
          ) : (
            <div className="space-y-1">
              <Link to="/login" className="block px-3 py-2 rounded hover:bg-indigo-50 text-indigo-600">Login</Link>
              <Link to="/" className="block px-3 py-2 rounded hover:bg-indigo-50 text-indigo-600">Register</Link>
            </div>
          )}
        </div>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col md:ml-64">
        {/* Navbar */}
        <header className="sticky top-0 z-10 bg-white border-b text-gray-700">
          <div className="flex items-center justify-between h-16 px-4">
            <div className="flex items-center gap-3">
              <button
                className="md:hidden p-2 rounded hover:bg-gray-100"
                onClick={() => setOpen((v) => !v)}
                aria-label="Toggle sidebar"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <Link to="/dashboard" className="hidden md:inline text-lg font-semibold">Welcome{user?.name ? `, ${user.name}` : ''}</Link>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-3">
                <Link to="/quizzes" className="px-3 py-1 rounded hover:bg-gray-100">Quizzes</Link>
                <Link to="/results" className="px-3 py-1 rounded hover:bg-gray-100">Results</Link>
              </div>

              <div className="flex items-center gap-2">
                {user ? (
                  <button onClick={handleLogout} className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700">Logout</button>
                ) : (
                  <>
                    <Link to="/login" className="px-3 py-1 rounded hover:bg-gray-100 text-gray-700">Login</Link>
                    <Link to="/" className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700">Register</Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </header>

        <main className="p-4 text-gray-800">
          {children}
        </main>
      </div>
    </div>
  );
}
