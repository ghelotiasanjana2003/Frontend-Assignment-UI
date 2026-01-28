import { Routes, Route } from "react-router-dom";
import LandingPage from "./Components/LandingPage";
import SideBar from "./Components/SideBar";

// Dummy Pages
const SideBarPage = ({ title }) => (
  <h1 style={{ padding: 40 }}>
    {title}
  </h1>
);

function App() {
  return (
    <div style={{ display: "flex" }} className="main-div">

      {/* Sidebar Always Visible */}
      <SideBar />

      {/* Pages */}
      <div style={{ flex: 1 }}>

        <Routes>

          <Route path="/" element={<LandingPage />} />

          <Route
            path="/documents"
            element={<SideBarPage title="Documents" />}
          />

          <Route
            path="/legal"
            element={<SideBarPage title="Legal" />}
          />

          <Route
            path="/refresh"
            element={<SideBarPage title="Refresh" />}
          />

          <Route
            path="/search"
            element={<SideBarPage title="Search" />}
          />

          <Route
            path="/location"
            element={<SideBarPage title="Location" />}
          />

          <Route
            path="/notifications"
            element={<SideBarPage title="Notifications" />}
          />

          <Route
            path="/bookmarks"
            element={<SideBarPage title="Bookmarks" />}
          />

          <Route
            path="/favorites"
            element={<SideBarPage title="Favorites" />}
          />

          <Route
            path="/wallet"
            element={<SideBarPage title="Wallet" />}
          />

        </Routes>

      </div>

    </div>
  );
}

export default App;
