import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Placeholder from './pages/Placeholder'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="verify" element={<Placeholder title="Verify a document" text="The upload form and analysis report will go here." />} />
        <Route path="how-it-works" element={<Placeholder title="How it works" text="A detailed explanation of each check will go here." />} />
        <Route path="about" element={<Placeholder title="About" text="Project background, team and contact details will go here." />} />
        <Route path="login" element={<Placeholder title="Sign in" text="Authentication will go here." />} />
        <Route path="*" element={<Placeholder title="Page not found" text="Check the address or return to the home page." />} />
      </Route>
    </Routes>
  )
}
