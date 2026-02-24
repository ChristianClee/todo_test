import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import "@/assets/styles/nullStyle.scss"
import "@/assets/styles/global.scss"
import App from './App.tsx'
import { Provider } from 'react-redux'
import { store } from '@/app/store/store.ts'


createRoot(document.getElementById('root')!).render(
  // <StrictMode>
    <BrowserRouter>
      <Provider store={store}>
      <App />
      </Provider>
    </BrowserRouter>
  // {/* </StrictMode>, */}
)
