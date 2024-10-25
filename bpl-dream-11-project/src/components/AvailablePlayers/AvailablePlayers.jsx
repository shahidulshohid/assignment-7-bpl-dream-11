import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import SinglePlayer from "../SinglePlayers/SinglePlayer";

const AvailablePlayers = ({choosePlayer, handlePriceBtn}) => {

    const [allPlayers, setAllPlayers] = useState([])
    
    useEffect(()=>{
        fetch('Players.json')
        .then(res => res.json())
        .then(data => setAllPlayers(data))
    }, [])
    return (
        <div>
            <h1 className="font-bold text-3xl text-gray-800 mb-6">Available Players</h1>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {
                allPlayers.map(player => <SinglePlayer key={player.player_id} player={player} choosePlayer={choosePlayer} handlePriceBtn={handlePriceBtn}></SinglePlayer>)
            }
           </div>
        </div>
    );
};

AvailablePlayers.propTypes = {
    choosePlayer:PropTypes.func.isRequired,
    handlePriceBtn:PropTypes.func.isRequired,
}
export default AvailablePlayers;