
import './App.css'
import Navbar from './components/Navbar/Navbar'
import Banner from './components/Banner/Banner'
import { useState } from 'react'
import PlayersContainer from './components/PlayersContainer/PlayersContainer'

function App() {
  //main balance control from banner button
  const [mainBalance, setMainBalance] = useState(0)
  const [toggle, setToggle] = useState(true)
  
  //handleMainBalance
  const handleMainBalance = (increaseBalance) => {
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
    </div>
  )
}

export default App
