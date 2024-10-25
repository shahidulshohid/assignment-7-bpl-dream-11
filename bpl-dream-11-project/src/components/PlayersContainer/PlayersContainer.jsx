import PropTypes from "prop-types";
import AvailablePlayers from "../AvailablePlayers/AvailablePlayers";
import SelectedPlayers from "../SelectedPlayers/SelectedPlayers";

const PlayersContainer = ({ handleToggleButton, toggle, choosePlayer, storePlayer, handleRemove, handlePriceBtn}) => {
  return (
    <div className="mb-36">
      <div className="text-right my-12 sticky top-24 z-50">
        <button className={`${toggle ? 'active btn font-semibold text-xl' : 'btn font-semibold text-xl'}`} onClick={() => handleToggleButton(true)}>
          Available
        </button>
        <button className={`${toggle ? 'btn font-semibold text-xl' : 'active btn font-semibold text-xl'}`} onClick={() => handleToggleButton(false)}>
          Selected ({storePlayer.length})
        </button>
      </div>
      {
        toggle ? <AvailablePlayers choosePlayer={choosePlayer} handlePriceBtn={handlePriceBtn}></AvailablePlayers> : <SelectedPlayers storePlayer={storePlayer} handleRemove={handleRemove} toggle={toggle} handleToggleButton={handleToggleButton}></SelectedPlayers>
      }
    </div>
  );
};

PlayersContainer.propTypes = {
  handleToggleButton: PropTypes.func.isRequired,
  toggle: PropTypes.array.isRequired,
  choosePlayer: PropTypes.func.isRequired,
  storePlayer: PropTypes.array.isRequired,
  handleRemove: PropTypes.func.isRequired,
  handlePriceBtn: PropTypes.func.isRequired,
};

export default PlayersContainer;
