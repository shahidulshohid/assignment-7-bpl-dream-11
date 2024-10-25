import footerImg from "../../assets/logo-footer.png";
const Footer = () => {
  return (
    <div className="bg-[#06091A] p-16">
      <div>
        <img className="w-24 h-24 mx-auto my-12" src={footerImg} alt="" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="text-lg font-semibold text-gray-200 mb-3">
              About Us
            </h3>
            <p className="text-sm text-gray-500 font-semibold">
              We are a passionate team
            </p>
            <p className="text-sm text-gray-500 font-semibold">
              dedicated to providing the best
            </p>
            <p className="text-sm text-gray-500 font-semibold">
              services to our customers.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-200 mb-3">
              Quick Links
            </h3>
            <ul className="text-sm text-gray-500 list-disc font-semibold">
              <li>Home</li>
              <li>Services</li>
              <li>About</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-200 mb-3">
              Subscribe
            </h3>
            <p className="text-sm text-gray-500 font-semibold">
              Subscribe to our newsletter for the
            </p>
            <p className="text-sm text-gray-500 font-semibold">
              latest updates.
            </p>
            <div className="my-4">
              <input
                className="w-[300px] h-[45px] p-3 rounded-r-lg lg:rounded-r-none rounded-l-lg border"
                type="text"
                placeholder="Enter your email"
              />
              <button className="text-lg font-semibold bg-orange-300 px-4 rounded-l-lg lg:rounded-l-none rounded-r-lg py-2 my-3 lg:my-0">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
      <hr className="my-8 text-sm" />
      <p className="text-sm text-center text-slate-600">@2024 Your Company All Rights Reserved.</p>
    </div>
  );
};

export default Footer;
