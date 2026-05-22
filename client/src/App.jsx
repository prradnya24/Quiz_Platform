import { BrowserRouter, Routes, Route }

from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import VerifyOTP from "./pages/VerifyOTP";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import QuizList from "./pages/QuizList";
import QuizAttempt from "./pages/QuizAttempt";
import Result from "./pages/Result";
import MyResults from "./pages/MyResults";
import AdminQuizForm from "./pages/AdminQuizForm";
function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Register />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/verify-otp"
          element={<VerifyOTP />}
        />

        <Route
        path="/dashboard"
        element={
        <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
      }
/>
      <Route
        path="/admin/quiz-form"
        element={
          <ProtectedRoute>
            <AdminQuizForm />
          </ProtectedRoute>
        }
      />
      <Route
  path="/quizzes"
  element={
    <ProtectedRoute>
      <QuizList />
    </ProtectedRoute>
      
  }
/>
  <Route
  path="/quiz/:id"
  element={
    <ProtectedRoute>
      <QuizAttempt />
    </ProtectedRoute>
      
  }
/>
  <Route
  path="/result"
  element={
    <ProtectedRoute>
      <Result />
    </ProtectedRoute>
  }
/>
  <Route
    path="/results"
    element={
      <ProtectedRoute>
        <MyResults />
      </ProtectedRoute>
    }
  />

      </Routes>

    </BrowserRouter>
  );
}

export default App;