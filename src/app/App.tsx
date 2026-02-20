import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Todo } from '@/components/pages/Todo/Todo'
import { Settings } from '@/components/pages/Settings/Settings';
import style from './style.module.scss';
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import "@/assets/styles/global.scss"


function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <header>

      </header>
      <main>
        <Routes>
          <Route path="/" element={<Todo />} />
          <Route path="/about" element={<Settings />} />
        </Routes>
      </main>
      <footer>

      </footer>
    </>
  )
}

export default App
