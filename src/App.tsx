import { Navigate, Route, Routes } from 'react-router-dom';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import RouteEffects from './components/RouteEffects';
import Home from './components/Home';
import GeneralInfo from './components/GeneralInfo';
import Program from './components/Program';
import Activities from './components/Activities';
import SundaySchool from './components/activities/SundaySchool';
import EldersQuorum from './components/activities/EldersQuorum';
import ReliefSociety from './components/activities/ReliefSociety';
import AaronicPriesthood from './components/activities/AaronicPriesthood';
import YoungWomen from './components/activities/YoungWomen';
import Primary from './components/activities/Primary';
import WardMission from './components/activities/WardMission';

function App() {
  return (
    <>
      <RouteEffects />
      <header>
        <NavBar />
      </header>
      <main>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/info' element={<GeneralInfo />} />
          <Route path='/program' element={<Program />} />
          <Route path='/activities' element={<Activities />}>
            <Route path='sunday-school' element={<SundaySchool />} />
            <Route path='elders-quorum' element={<EldersQuorum />} />
            <Route path='relief-society' element={<ReliefSociety />} />
            <Route path='aaronic-priesthood' element={<AaronicPriesthood />} />
            <Route path='young-women' element={<YoungWomen />} />
            <Route path='primary' element={<Primary />} />
            <Route path='ward-mission' element={<WardMission />} />
          </Route>
          <Route path='*' element={<Navigate to='/' replace />} />
        </Routes>
      </main>
      <footer>
        <Footer />
      </footer>
    </>
  );
}

export default App;
