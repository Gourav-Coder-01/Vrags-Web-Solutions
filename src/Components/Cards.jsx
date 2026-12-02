const Cards = ({
  header,
  color = "bg-blue-600/20 text-blue-300 border-blue-500/40",
  text1,
  text2,
  borderColor = "border-blue-500/30 hover:border-yellow-400",
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`w-full flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-blue-950/75 via-zinc-950 to-black border shadow-lg hover:shadow-yellow-400/10 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1.5 group cursor-pointer ${borderColor}`}
    >
      <div>
        {/* Badge & Title */}
        <div className="flex flex-col space-y-3 mb-4">
          <span
            className={`self-start px-3 py-1 rounded-full text-xs font-bold tracking-wide border ${color}`}
          >
            {text1}
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white group-hover:text-yellow-400 transition-colors duration-300">
            {header}
          </h3>
        </div>

        {/* Body Text */}
        <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-6 font-medium">
          {text2}
        </p>
      </div>

      {/* Footer Link */}
      <div className="pt-4 border-t border-blue-500/20 flex items-center text-yellow-400 text-sm font-bold group-hover:text-yellow-300 transition-colors">
        <span>Learn More</span>
        <svg
          className="w-4 h-4 ml-2 transform group-hover:translate-x-1.5 transition-transform duration-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.5"
            d="M9 5l7 7-7 7"
          />
        </svg>
      </div>
    </div>
  );
};

export default Cards;