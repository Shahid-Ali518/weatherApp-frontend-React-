import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/common/Navbar';
import HomePage from './components/home/HomePage';
import AboutPage from './components/about/AboutPage';
import Footer from './components/common/Footer';
import LoginWithGooglePage from './components/google_auth/LoginWithGooglePage';
import ProfilePage from './components/profile/ProfilePage';

function App() {


  return (

    <BrowserRouter>

      <div className="App">

        <Navbar />

    
          <Routes>

            <Route path='/home' element={<HomePage />} />
            <Route path='*' element={<HomePage />} />
            <Route path='/about' element={<AboutPage />} />
            <Route path='/login' element={<LoginWithGooglePage />} />
            <Route path='/profile' element={<ProfilePage />} />
            


          </Routes>

          <Footer />
      


      </div>

    </BrowserRouter>


  );

}

export default App;
