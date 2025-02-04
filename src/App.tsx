import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import '@rainbow-me/rainbowkit/styles.css'
import { GlobalProvider } from './context';

import { useNotificationStore } from "./hooks/useNotification";

import { GlobalStyle } from './styles/GlobalStyle';
import { Notification } from './components/Notification';

import TopPage from './pages/toppage';
import GamePage from './pages/gamepage';
import NotFound from './components/404page';
import ErrorComponent from './components/error';
import Layout from './components/layouts';

const App: React.FC = () => {
  const { message, type, hideNotification } = useNotificationStore();

  return (
    <GlobalProvider>
      <GlobalStyle />
      <BrowserRouter>
        <Layout>
          <Routes>

            <Route path="/game" element={<GamePage />} />
            <Route path="/" element={<TopPage />} />
            <Route path="/error" element={<ErrorComponent />} />
            <Route path="/not-found" element={<NotFound />} />

          </Routes>
        </Layout>
      </BrowserRouter>
      {type && (
        <Notification
          message={message}
          type={type as "success" | "error"}
          onClose={hideNotification}
        />
      )}
    </GlobalProvider>
  );
};

export default App;
