import React from 'react';
import ReactDOM from 'react-dom/client';
import './App.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import {createBrowserRouter, RouterProvider } from 'react-router-dom';
import SingleCard from './componnets/SingleCard';
import Navbar from './componnets/Navbar';
import { InputProvider } from './componnets/Context';

const router=createBrowserRouter([
  {
    path:'/',
    element: <App />
  },
  {
    path:'/card',
    element:<SingleCard/>
  }
])

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <InputProvider>
    <Navbar/>

  <RouterProvider router={router}/>
    </InputProvider>

    
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
