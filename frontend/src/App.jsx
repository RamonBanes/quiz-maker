import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Layout from "./components/Layout";
import QuizList from "./pages/QuizList";
import QuizView from "./pages/QuizView";
import CreateQuiz from "./pages/CreateQuiz";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<QuizList />} />
            <Route path="quiz/:id" element={<QuizView />} />
            <Route path="create" element={<CreateQuiz />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;