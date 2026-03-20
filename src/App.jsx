import roots from "./url/Imports"
import { Routes,Route } from "react-router-dom";
function App() {

  return (
    <>
      <main className="overflow-hidden" >
        <Routes>
          <Route path="/" element={<roots.FirstPage/>} />
          <Route path="/wallpaper" element={<roots.Content/>}/>
          <Route path="/login" element={<roots.Login/>}/>
          <Route path="/signup" element={<roots.Signup/>}/>
          <Route path="/about" element={<roots.About/>}/>
          <Route path="/contact" element={<roots.Contact/>}/>
          <Route path="/gallery/:id" element={<roots.ImageModal/>}/>
        </Routes>
      </main>
    </>
  )
}

export default App;
