interface OptionButtonProps {
  text: string;
  onClick: () => void;
  index?: number;
}

export default function OptionButton({ text, onClick, index }: OptionButtonProps) {
  return (
    <button
      onClick={onClick}
      className="w-full p-3 md:p-4 lg:p-5 bg-gray-800 border-2 border-yellow-400 rounded-2xl hover:bg-gray-700 hover:border-yellow-300 transition-all duration-300 text-left group"
    >
      <div className="flex items-center space-x-3 md:space-x-4">
        <div className="w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 bg-yellow-400 rounded-full flex items-center justify-center group-hover:bg-yellow-300 transition-colors flex-shrink-0">
          <svg className="w-3 h-3 md:w-4 md:h-4 lg:w-5 lg:h-5 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        </div>
        <span className="text-white text-sm md:text-lg lg:text-xl leading-tight">{text}</span>
      </div>
    </button>
  );
}
