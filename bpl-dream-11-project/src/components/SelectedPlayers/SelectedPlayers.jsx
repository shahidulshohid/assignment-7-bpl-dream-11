
import PropTypes from "prop-types";
import SelectedPlayer from "../SelectedPlayer/SelectedPlayer";
import AvailablePlayers from "../AvailablePlayers/AvailablePlayers";
const SelectedPlayers = ({storePlayer, handleRemove, toggle, handleToggleButton}) => {
    return (
        <div>
            <h1 className="font-bold text-3xl text-gray-800">Selected Players ({storePlayer.length} / 6)</h1>
           {
                storePlayer.map(player => <SelectedPlayer key={player.player_id} player={player}  handleRemove={handleRemove}></SelectedPlayer>)
            }

            <button onClick={()=>handleToggleButton(true)} className="active btn font-semibold text-xl my-5">Add More Player</button>
            {
                toggle ? <AvailablePlayers></AvailablePlayers> : ''
            }
        </div>
    );
};

SelectedPlayers.propTypes = {
    storePlayer:PropTypes.array.isRequired,
    handleRemove:PropTypes.func.isRequired,
    toggle:PropTypes.array.isRequired,
    handleToggleButton:PropTypes.func.isRequired,
}

export default SelectedPlayers;