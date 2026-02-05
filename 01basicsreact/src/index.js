import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './App';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);


// reportWebVitals();
// react apna khud ka dom bhi bnata h jise virtual dom khte h
// jb bhi hum react me koi changes krte h to wo pehle virtual dom me jata h fir real dom me jata h
// isse performance bdi h jati h kyuki direct real dom me changes krne se pura page reload hota h
// virtual dom me sirf wahi part change hota h jo change hua hota h
