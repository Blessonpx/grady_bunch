import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MyComponent from './pages/integrations/MyComponent';
import ManageConnection from './pages/integrations/ManageConnection';
import NewConfiguration from './pages/integrations/NewConfiguration';
import TemplateListing from './pages/integrations/TemplateListing';

ReactDOM.createRoot(document.getElementById('root')).render(
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<MyComponent />} />
            <Route path="/manage-connection" element={<ManageConnection />} />
            <Route path="/manage-connection/new" element={<NewConfiguration />} />
            <Route path="/manage-connection/templates" element={<TemplateListing />} />
        </Routes>
    </BrowserRouter>
);
