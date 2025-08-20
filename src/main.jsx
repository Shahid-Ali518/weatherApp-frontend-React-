// src/main.jsx (or Root.jsx)
import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import App from './App.jsx';

const Root = () => {

  return (
    <>
       <App />
    </>
  );
};

// Render the Root component into the DOM
createRoot(document.getElementById('root')).render(
  <Root />
);
