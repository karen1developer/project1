import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { ROUTING_ITEMS } from "./assets/arrays";
import { Header, Footer } from "./components";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        {ROUTING_ITEMS.map((e, i) => (
          <Route path={e.path} element={e.component} key={i} />
        ))}
      </Routes>
      <ToastContainer />
      <Footer />
    </Router>
  );
}

export default App;
