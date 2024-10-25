import PropTypes from "prop-types";
import { FaUser } from "react-icons/fa";
import { FaFlag } from "react-icons/fa";

const SinglePlayer = ({ player, choosePlayer, handlePriceBtn}) => {
  const {batting_type, bowling_type, bidding_price, country, image, name, role} = player
  return (
        <div className="border rounded-xl p-4">
      <div className="card">
      <figure>
          <img className="w-full h-96 rounded-xl"
            src={image}
            alt="Shoes"
          />
        </figure>
        <div className="flex items-center gap-2 text-2xl font-bold my-3">
        <FaUser />
        <h2>{name}</h2>
        </div>
        <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
            <FaFlag className="text-gray-300" />
            <p className="text-gray-400">{country}</p>
            </div>
            <button className="btn text-gray-600">{role}</button>
        </div>
        <hr className="my-3"/>
        <h3 className="text-xl text-gray-900 font-bold">Rating</h3>
        <div className="flex justify-between items-center my-3">
            <p className="text-gray-800 font-semibold">{batting_type}</p>
            <p className="text-gray-500 font-semibold">{bowling_type}</p>
        </div>
        <div className="flex justify-between items-center">
            <button onClick={()=>handlePriceBtn(bidding_price)} className="text-gray-800 font-bold">Price: ${bidding_price}</button>
            <button onClick={()=>choosePlayer(player)} className="btn bg-transparent border text-sm font-semibold text-gray-600">Choose Player</button>
        </div>
      </div>
    </div>
  );
};

SinglePlayer.propTypes = {
  player: PropTypes.array.isRequired,
  choosePlayer:PropTypes.func.isRequired,
  handlePriceBtn:PropTypes.func.isRequired
};

export default SinglePlayer;
