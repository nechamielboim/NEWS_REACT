import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./Components/headr";
import Side from "./Components/side";
import Home from "./Components/home";
import Economy from "./Components/economy";
import Culture from "./Components/culcute";
import Sports from "./Components/sports";
import Galleries from "./Components/galleries";
import Video from "./Components/video";
import { News } from "./Components/news";
function App() {
  return (
    <BrowserRouter>
      <Header />
      <Side />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/news" element={<News />} />
        <Route path="/economy" element={<Economy />} />
        <Route path="/sports" element={<Sports />} />
        <Route path="/culture" element={<Culture />} />
        <Route path="/galleries" element={<Galleries />} />
        <Route path="/video" element={<Video />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
