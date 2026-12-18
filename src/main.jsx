import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import MyComponent from './pages/integrations/MyComponent';

ReactDOM.createRoot(document.getElementById('root')).render(
    <BrowserRouter>
        <MyComponent />
    </BrowserRouter>
);
