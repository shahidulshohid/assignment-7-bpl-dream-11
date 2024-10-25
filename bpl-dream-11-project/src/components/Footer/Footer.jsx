import footerImg from '../../assets/logo-footer.png'
const Footer = () => {
    return (
        <div className="bg-[#06091A] p-24">
            <div className="">
                <img className='w-20 h-20 mx-auto my-6' src={footerImg} alt="" />
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
                    <div>
                        <h3 className='text-lg font-semibold text-gray-200 mb-3'>About Us</h3>
                        <p className='text-sm text-gray-500'>We are a passionate team</p>
                        <p className='text-sm text-gray-500'>dedicated to providing the best</p>
                        <p className='text-sm text-gray-500'>services to our customers.</p>
                    </div>
                    <div>
                    <h3 className='text-lg font-semibold text-gray-200 mb-3'>Quick Links</h3>
                    <ul className='text-sm text-gray-500'>
                        <li>Home</li>
                        <li>Services</li>
                        <li>About</li>
                        <li>Contact</li>
                    </ul>
                    </div>
                    <div>
                    <h3 className='text-lg font-semibold text-gray-200 mb-3'>Subscribe</h3>
                    <p>Subscribe to our newsletter for the</p>
                    <p>latest updates.</p>
                    </div>
                </div>
        </div>
        </div>
    );
};

export default Footer;

   