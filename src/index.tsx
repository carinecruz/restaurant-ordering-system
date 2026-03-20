import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import {Provider} from 'react-redux';
import { store } from './store/store';
import { BrowserRouter, Route, Routes } from 'react-router';
import Navbar from './components/Navbar';
import Cart from './components/Cart';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
  <Provider store={store}>
    <BrowserRouter>
            <header>
        <Navbar/>
      </header>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </BrowserRouter>
  </Provider>
  </React.StrictMode>

);
