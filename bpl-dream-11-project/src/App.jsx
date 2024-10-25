import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Banner from "./components/Banner/Banner";
import { useState } from "react";
import PlayersContainer from "./components/PlayersContainer/PlayersContainer";
import Footer from "./components/Footer/Footer";
import { toast } from "react-toastify";
import Newsletter from "./components/Newsletter/Newsletter";

function App() {
  //main balance control from banner button
  const [mainBalance, setMainBalance] = useState(0);
  const [toggle, setToggle] = useState(true);
  const [storePlayer, setStorePlayer] = useState([]);

  //handleMainBalance
  const handleMainBalance = (increaseBalance) => {
    toast.success("Balance added success");
    setMainBalance(mainBalance + increaseBalance);
  };

  // handle toggle button
  const handleToggleButton = (status) => {
    if (status === true) {
      setToggle(true);
    } else {
      setToggle(false);
    }
  };

  // choose player and store player
  const choosePlayer = (player) => {
    const isExist = storePlayer.find(
      (previous) => previous.player_id === player.player_id
    );

    if (mainBalance <= 0) {
      toast.warning("Not enough money to buy this player. Claim some Credit");
    } else if (isExist) {
      toast.warning("Player Already Exist");
    } else if (storePlayer.length === 6) {
      toast.warning("All ready you have added 6 players");
    } else {
      toast.success('Congrates!! You can choose player now')
      setStorePlayer([...storePlayer, player]);
    }
  };

  //handle remove button
  const handleRemove = (id) => {
    const updateStorePlayer = storePlayer.filter(
      (player) => player.player_id !== id
    );
    setStorePlayer(updateStorePlayer);
  };

  // handle price button 
  const handlePriceBtn = (price) => {
    if(mainBalance <= 0){
      toast.warning('There is no enough money in main Balance')
    }
    else{
      toast.success('Congrates to buy player from here')
      setMainBalance(mainBalance - price)
    }
  }

  return (
    <div>
      {/* navbar */}
      <Navbar mainBalance={mainBalance}></Navbar>
      <div className="w-11/12 mx-auto">
        {/* banner */}
        <Banner handleMainBalance={handleMainBalance}></Banner>
        {/* main part start here*/}
        <PlayersContainer
          handleToggleButton={handleToggleButton}
          toggle={toggle}
          choosePlayer={choosePlayer}
          storePlayer={storePlayer}
          handleRemove={handleRemove}
          handlePriceBtn={handlePriceBtn}
        ></PlayersContainer>
        {/* newsletter */}
        <Newsletter></Newsletter>
      </div>
        {/* footer section */}
        <Footer></Footer>
    </div>
  );
}

export default App;
