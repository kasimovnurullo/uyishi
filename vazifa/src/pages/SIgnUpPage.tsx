import "../assets/styles/sign-up.css";
import img1 from '../assets/icons/Illustration.svg'

export const SIgnUpPage = () => {
  return (
    <section className=" h-screen p-[25px_38px]">
      <div className="flex rounded-[24px] h-full">
        <div className="bg-[#3F8CFF] max-w-[50%] w-[100%] rounded-[20px_0px_0px_20px] flex flex-col text-white pl-[84px] gap-y-[44px] ">
          <div className="flex pt-[60px] gap-x-[30px]">
            <img src="logo.svg" alt="" />
            <span className="brand-tittle">Woorkroom</span>
          </div>
          <p className="description max-w-[450px]">
            Your place to work Plan. Create. Control.
          </p>
          <img src={img1} alt="" />
        </div>
        <div className="max-w-[50%] w-[100%] bg-white">
          <div>
            <h1>Sign In to Woorkroom</h1>
          </div>
        </div>
      </div>
    </section>
  );
};
