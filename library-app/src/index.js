import React from 'react';
import './index.css';
import App from './App';
import {createRoot} from 'react-dom/client';
import './scss/main.scss';

const container  = document.getElementById('root');
const root = createRoot(container);
root.render(<App/>);

