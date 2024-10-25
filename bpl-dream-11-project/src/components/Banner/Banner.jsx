import PropTypes from 'prop-types';
import backgroundImg from '../../assets/bg-shadow.png'
import bannerImg from '../../assets/banner-main.png'

const Banner = ({handleMainBalance}) => {
  return (
    <div style={{background:`url(${backgroundImg})`, backgroundPosition:'center', backgroundSize:'cover', backgroundRepeat:'no-repeat', backgroundColor:'black', borderRadius:'20px', padding: '15px'}}>
         <div className="hero rounded-xl my-12">
      <div className="hero-content text-center">
        <div className="max-w-4xl">
            <div className='flex justify-center'>
            <img src={bannerImg} alt="" />
            </div>
          <h1 className="text-2xl md:text-4xl font-bold  my-3 text-gray-100">Assemble Your Ultimate Dream 11 Cricket Team </h1>
          <p className="mb-3 text-xl text-gray-400 font-bold">Beyond Boundaries Beyond Limits</p>
          <button onClick={()=>handleMainBalance(600000)} className="btn bg-[#E7FE29]">Claim Free Credit</button>
        </div>
      </div>
    </div>
    </div>
 
  );
};

Banner.propTypes = {
    handleMainBalance:PropTypes.func.isRequired,
}

export default Banner;
