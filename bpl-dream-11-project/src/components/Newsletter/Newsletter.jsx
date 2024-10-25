import newsImg from '../../assets/bg-shadow.png'
const Newsletter = () => {
    return (
        <div className='border-2 rounded-xl p-3 bg-slate-50 relative -bottom-24'>
            <div className='rounded-xl' style={{background:`url(${newsImg})`, backgroundPosition:'center', backgroundSize:'cover', backgroundRepeat:'no-repeat', backgroundColor:'white' }}>
            <div className='flex flex-col items-center gap-4 py-12'>
            <h1 className='text-3xl font-bold text-gray-800 text-center'>Subscribe to our Newsletter</h1>
            <p className='text-lg text-gray-500 font-semibold'>Get the latest updates and news right in your inbox!</p>
            <div>
                <input className='w-[300px] lg:w-[600px] h-[45px] p-3 rounded-lg border' type="text" placeholder='Enter your email' />
                <button className='ml-3 text-lg font-semibold bg-amber-300 px-4 rounded-lg py-2 my-3 md:my-0'>Subscribe</button>
            </div>
            </div>
        </div>
        </div>
    );
};

export default Newsletter;