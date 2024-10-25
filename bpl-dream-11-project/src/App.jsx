
import './App.css'
import Navbar from './components/Navbar/Navbar'
import Banner from './components/Banner/Banner'
import { useState } from 'react'
import PlayersContainer from './components/PlayersContainer/PlayersContainer'
import Footer from './components/Footer/Footer'
import {toast } from 'react-toastify';

function App() {
  //main balance control from banner button
  const [mainBalance, setMainBalance] = useState(0)
  const [toggle, setToggle] = useState(true)
  
  //handleMainBalance
  const handleMainBalance = (increaseBalance) => {
    toast.success("Success message!");
    setMainBalance(mainBalance + increaseBalance )
  }

  // handle toggle button
  const handleToggleButton = (status) =>{
    if(status === true){
      setToggle(true)
    }
    else{
      setToggle(false)
    }
  }

  return (
    <div className='w-11/12 mx-auto'>
      {/* navbar */}
      <Navbar mainBalance={mainBalance}></Navbar>
      {/* banner */}
      <Banner handleMainBalance={handleMainBalance}></Banner>
      {/* main part start here*/}
      <PlayersContainer handleToggleButton={handleToggleButton} toggle={toggle}></PlayersContainer>
      {/* footer section */}
      <Footer></Footer>
    </div>
  )
}

export default App
