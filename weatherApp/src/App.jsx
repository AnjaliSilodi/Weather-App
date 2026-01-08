import WeatherApp from './components/WeatherCard';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PageNotFound from './components/PageNotFound';

function App() {
  return (
    <>
      <div className="font-serif">
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<WeatherApp />}></Route>
            <Route path='/PageNotFound' element={<PageNotFound />}></Route>
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;