const Footer = () => {
  const date = new Date();
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-center sm:text-left py-5 px-4 sm:px-7 bg-[#0F1117] border-t border-[#A0A6B5] w-full">
      <h2 className="text-white font-semibold">Movie Explorer</h2>
      <p className="text-[#A0A6B5] text-sm sm:text-base">
        &copy; {date.getFullYear()} Movie Explorer. All Rights Reserved
      </p>
      <p className="text-[#A0A6B5] text-sm sm:text-base">Movie data provided by TMDB</p>
    </div>
  );
};

export default Footer;
