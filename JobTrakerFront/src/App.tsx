import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

import JobsPage from "./pages/JobsPage";
import AddJob from "./pages/AddJob";
import Dashboard from "./pages/Dashboard";
import Settings from "./pages/Settings";

import "./index.css";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          {<Route path="/" element={<Dashboard />} />}
          <Route path="/jobs" element={<JobsPage />} />
          {<Route path="/add-job" element={<AddJob />} />}
          {<Route path="/settings" element={<Settings />} />}
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
