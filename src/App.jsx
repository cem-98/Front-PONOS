import { BrowserRouter, Routes, Route } from "react-router-dom";

import AuthHome from "./components/login-signin/AuthHome";
import Home from "./components/home/Home";
import ProfileSearch from "./components/profile-search/Home";
import Profile from "./components/professional-profile/Profile";
import ChatInterface from "./components/ChatInterface/ChatInterface";
import DashboardHome from "./components/dashboard/Home";
import Mensajes from "./components/dashboard/Mensajes";
import Reseñas from "./components/dashboard/Reseñas";
import Config from "./components/dashboard/Config";
import Post from "./components/post/Post";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login"              element={<AuthHome />} />
        <Route path="/registro"           element={<AuthHome />} />
        <Route path="/"                   element={<Home />} />
        <Route path="/buscar"             element={<ProfileSearch />} />
        <Route path="/perfil/:id"         element={<Profile />} />
        <Route path="/chat"               element={<ChatInterface />} />
        <Route path="/dashboard"          element={<DashboardHome />} />
        <Route path="/dashboard/mensajes" element={<Mensajes />} />
        <Route path="/dashboard/reseñas"  element={<Reseñas />} />
        <Route path="/dashboard/config"   element={<Config />} />
        <Route path="/publicar"           element={<Post />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
