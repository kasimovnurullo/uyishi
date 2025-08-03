const sidebar = () => {
  return (
    <aside className="w-[200px]  bg-white  rounded-[24px] sidebar">
      <img
        src="CompanyLogo.svg"
        alt="logo"
        className="pt-[37px] pl-[20px] pb-[40px]"
      />
      <div className="flex flex-col gap-y-40">
        <div className="pl-[16px] ">
          <div className="w-[172px] h-[42px] bg-sky-200 mb-1 flex items-center gap-x-[16px] p-[10px] text-sky-500 rounded-[10px] ">
            {" "}
            <img src="active.svg" alt="" /> Dashboard{" "}
          </div>
          <div className="w-[172px] h-[42px] bg-white mb-1 flex items-center gap-x-[16px] p-[10px] text-[#7D8592] rounded-[10px] ">
            {" "}
            <img src="project.svg" alt="" /> Projecta
          </div>
          <div className="w-[172px] h-[42px] bg-white mb-1 flex items-center gap-x-[16px] p-[10px] text-[#7D8592] rounded-[10px] ">
            {" "}
            <img src="calendar.svg" alt="" /> Calendar
          </div>
          <div className="w-[172px] h-[42px] bg-white mb-1 flex items-center gap-x-[16px] p-[10px] text-[#7D8592] rounded-[10px] ">
            {" "}
            <img src="vacation.svg" alt="" /> Vacations
          </div>
          <div className="w-[172px] h-[42px] bg-white mb-1 flex items-center gap-x-[16px] p-[10px] text-[#7D8592] rounded-[10px] ">
            {" "}
            <img src="empleye.svg" alt="" /> Employes
          </div>
          <div className="w-[172px] h-[42px] bg-white mb-1 flex items-center gap-x-[16px] p-[10px] text-[#7D8592] rounded-[10px] ">
            {" "}
            <img src="message.svg" alt="" /> Messages
          </div>
          <div className="w-[172px] h-[42px] bg-white mb-1 flex items-center gap-x-[16px] p-[10px] text-[#7D8592] rounded-[10px] ">
            {" "}
            <img src="info.svg" alt="" /> Info Portal
          </div>
        </div>
        <div className="p-[0px_16px]">
          <img src="Support.svg" alt="" />
        </div>
      </div>
      <div className="flex gap-x-[7px] mt-[50px] p-[0px_24px] text-[#7D8592]">
        <img src="logout.svg" alt="logout" />
        Logout
      </div>
    </aside>
  );
};

export default sidebar;
