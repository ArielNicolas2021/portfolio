import { BrowserRouter, Routes, Route } from "react-router";
import { App } from '../pages/App.jsx'
import { DetailProyect } from "../pages/DetailProyect.jsx";

export const RoutesProvider = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/proyecto/:id" element={<DetailProyect />} />
      </Routes>
    </BrowserRouter>
  )
}
