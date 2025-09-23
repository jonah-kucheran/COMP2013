import './App.css'
import Resort from './Components/Resort'

function App() {
  return (
    <>
      <h1>Resorts Lite</h1>
      <br />
      <div className='main-container'>
        <Resort image="src\assets\images\1.jpg" country="Indonesia" name="Gili Air Hotel" rating="4.8" rate="589" />
        <Resort image="src\assets\images\2.jpg" country="Seychelles" name="Hilton Resort" rating="4.2" rate="629" />
        <Resort image="src\assets\images\3.jpg" country="US Virgin Islands" name="Goa Resort" rating="3.5" rate="485" />
        <Resort image="src\assets\images\4.jpg" country="Bahamas" name="Kuredu Resort" rating="4.1" rate="729" />
        <Resort image="src\assets\images\5.jpg" country="Mauritius" name="Trou D'eau Douce" rating="4.9" rate="877" />
        <Resort image="src\assets\images\6.jpg" country="Bermuda" name="Staniel Cay Hotel" rating="3.2" rate="365" />
        <Resort image="src\assets\images\3.jpg" country="These are" name="my changes!" rating="4.0" rate="123" />
      </div>
    </>
  )
}

export default App
