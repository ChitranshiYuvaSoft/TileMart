import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import "./styles/tailwind.css"
import "./styles/index.css"
import App from './App.jsx'
import { Provider } from 'react-redux'
import store from 'redux/store'
import { PersistGate } from 'redux-persist/integration/react'
import { persistor } from 'redux/store'
import "./api/interceptors";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <App />
      </PersistGate>
    </Provider>
  </StrictMode>,
)
      