import { Routes, Route } from "react-router";
import Header from "../src/components/Header";
import HeaderLogin from "../src/components/HeaderLogin";
import Main from "../src/components/Main";
import LoginPage from "../src/pages/LoginPage";
import Register from "./pages/Register";
import Footer from "../src/components/Footer";

function App() {
  return (
    <>
      <Routes>
        <Route
          path="/login"
          element={
            <>
              <HeaderLogin />
              <LoginPage />
            </>
          }
        />
        <Route
          path="/register"
          element={
            <>
              <HeaderLogin />
              <Register />
            </>
          }
        />
        <Route
          path="/"
          element={
            <>
              <Header />
              <Main />
              <Footer />
            </>
          }
        />
      </Routes>
    </>
  );
}

export default App;
