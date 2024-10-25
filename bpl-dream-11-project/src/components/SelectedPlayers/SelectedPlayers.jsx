
import PropTypes from "prop-types";
const SelectedPlayers = ({storePlayer}) => {
    return (
        <div>
            <h1 className="font-bold text-3xl text-gray-800">Selected Players ({storePlayer.length} / 6)</h1>
            {
                storePlayer.map(player =>(<li key={player.player_id}><img className="w-24 h-24 rounded-full" src={player.image} alt="" /></li>))
            }
        </div>
    );
};

SelectedPlayers.propTypes = {
    storePlayer:PropTypes.array.isRequired,
}

export default SelectedPlayers;