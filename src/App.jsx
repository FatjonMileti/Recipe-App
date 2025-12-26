import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage from './pages/home'
import MealPage from './pages/meal'
import './index.css'

export default function App() {
  return (
    <div className="app">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/meal/:mealId" element={<MealPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}
