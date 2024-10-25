import PropTypes from "prop-types";

const SinglePlayer = ({ player }) => {
  console.log(player);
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
        <h2>{name}</h2>
        <div className="flex justify-between items-center border-b">
            <p>{country}</p>
            <button className="mb-4">{role}</button>
        </div>
        <h3>Rating</h3>
        <div className="flex justify-between items-center">
            <p>{batting_type}</p>
            <p>{bowling_type}</p>
        </div>
        <div className="flex justify-between items-center">
            <p>{bidding_price}</p>
            <button>Change Player</button>
        </div>
      </div>
    </div>
  );
};

SinglePlayer.propTypes = {
  player: PropTypes.array.isRequired,
};

export default SinglePlayer;
