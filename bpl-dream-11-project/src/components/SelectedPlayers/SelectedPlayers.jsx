
import PropTypes from "prop-types";
import SelectedPlayer from "../SelectedPlayer/SelectedPlayer";
const SelectedPlayers = ({storePlayer, handleRemove}) => {
    return (
        <div>
            <h1 className="font-bold text-3xl text-gray-800">Selected Players ({storePlayer.length} / 6)</h1>
           {
                storePlayer.map(player => <SelectedPlayer key={player.player_id} player={player}  handleRemove={handleRemove}></SelectedPlayer>)
            }
        </div>
    );
};

SelectedPlayers.propTypes = {
    storePlayer:PropTypes.array.isRequired,
    handleRemove:PropTypes.func.isRequired,
}

export default SelectedPlayers;