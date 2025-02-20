import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import '@rainbow-me/rainbowkit/styles.css'
import { GlobalProvider } from './context';

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { GlobalStyle } from './styles/GlobalStyle';
import { Notification } from './components/Notification';

import TopPage from './pages/toppage';

import GamePage from './pages/gamepage';
import NotFound from './components/404page';
import ErrorComponent from './components/error';
import Layout from './components/layouts';
import ContractPanel from './pages/contract-panel';

const App: React.FC = () => {

  return (
    <GlobalProvider>
      <GlobalStyle />
      <BrowserRouter>
        <Layout>
          <Routes>

            <Route path="/game" element={<GamePage />} />
            <Route path="/error" element={<ErrorComponent />} />
            <Route path="/not-found" element={<NotFound />} />
            <Route path='/contract-panel' element = {<ContractPanel/>} />

            <Route path="/" element={<TopPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
      <ToastContainer position='top-center' />
    </GlobalProvider>
  );
};

export default App;
