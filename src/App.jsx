import Navbar from "./Navbar/Navbar"
import { Analytics } from "@vercel/analytics/react";

const App = () => {
  return (
    <div>
      <Analytics />
      <Navbar />
    </div>
  )
}

export default App
