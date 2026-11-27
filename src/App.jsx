import Navbar from "./Navbar/Navbar"
import { Analytics } from "@vercel/analytics/next"

const App = () => {
  return (
    <div>
      <Analytics />
      <Navbar />
    </div>
  )
}

export default App
