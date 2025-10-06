import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import Welcomepage from './Welcomepage';
import Tablecomponent from './Tablecomponent';
import Parentcomponent from './Parentcomponent';
import Childcomponent from './Childcomponent';
import Usereference from './Usereference';
import Component from './Component';
import Anime from './anime';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/*<Welcomepage />
    <Tablecomponent/>
    <Parentcomponent/>
    <Usereference/>
    <Component/>*/}
    <Anime/>
  </React.StrictMode>

);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
