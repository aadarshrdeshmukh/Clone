import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import GetStarted from './pages/GetStarted/GetStarted';
import Home from './pages/Home/Home';
import SelectDevice from './pages/SelectDevice/SelectDevice';
import ConnectLedger from './pages/ConnectLedger/ConnectLedger';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/landing" element={<GetStarted />} />
          <Route path="/select-device" element={<SelectDevice />} />
          <Route path="/connect-ledger" element={<ConnectLedger />} />
          <Route path="/get-started" element={<GetStarted />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
