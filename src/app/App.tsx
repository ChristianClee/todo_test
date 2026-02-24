import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { TodoPage } from '@/components/pages/ToDo/Todo'
import { Settings } from '@/components/pages/Settings/Settings';
import style from './style.module.scss';
// import { initLocalStorage } from '@/app/localStoreage/initStorage';


function App() {


  return (
    <>
      <header>

      </header>
      <main className={style.main}>
        <Routes>
          <Route path="/" element={<TodoPage />} />
        </Routes>
      </main>
      <footer>

      </footer>
    </>
  )
}

export default App
