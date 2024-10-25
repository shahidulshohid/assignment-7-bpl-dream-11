
import PropTypes from "prop-types";
import { MdDelete } from "react-icons/md";

const SelectedPlayer = ({player, handleRemove}) => {
    console.log(player)
    const {image, name, role, player_id} = player
    return (
        <div>
            <div className="flex items-center justify-between my-6 border-b-2">
           <div className="flex items-center gap-6 mb-6">
           <img className="w-20 h-20 rounded-full" src={image} alt="" />
            <div>
                <h2 className="text-xl font-bold text-gray-700">{name}</h2>
                <h4 className="text-lg font-bold text-gray-700">{role}</h4>
            </div>
           </div>
           <button onClick={()=>handleRemove(player_id)} className="mb-6">
           <MdDelete className="text-3xl text-yellow-500" />
           </button>
        </div>
        </div>
    );
};

SelectedPlayer.propTypes = {
    player:PropTypes.array.isRequired,
    handleRemove:PropTypes.func.isRequired,
}

export default SelectedPlayer;