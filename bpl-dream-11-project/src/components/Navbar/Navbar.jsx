
import PropTypes from 'prop-types';
import logImg from "../../assets/logo.png";
import { AiFillDollarCircle } from "react-icons/ai";

const Navbar = ({mainBalance}) => {
  return (
    <div className="w-11/12 mx-auto flex items-center justify-between my-5 pt-5 pb-5 mb-12 sticky top-0 z-50 bg-gray-50">
      <div>
        <img className="w-16 h-16" src={logImg} alt="" />
      </div>
      <div className="flex items-center">
        <ul className="hidden sm:flex text-xl">
          <li className="mx-4 md:mx-5">Home</li>
          <li className="mx-4 md:mx-5">Fixture</li>
          <li className="mx-4 md:mx-5">Teams</li>
          <li className="mx-4 md:mx-5">Schedules</li>
        </ul>
        <button className="flex items-center gap-1 border rounded-xl p-2">
          <p className="text-xl font-semibold">{mainBalance} Coin</p>
          <AiFillDollarCircle className="text-xl text-yellow-500" />
        </button>
      </div>
    </div>
  );
};

Navbar.propTypes = {
  mainBalance:PropTypes.array.isRequired,
}

export default Navbar;

