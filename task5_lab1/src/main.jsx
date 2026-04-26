import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import MainLayout from './Layout/MainLayout.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Provider } from 'react-redux';
import { store } from './store/index.js';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <MainLayout />
    </Provider>
  </StrictMode>,
)
