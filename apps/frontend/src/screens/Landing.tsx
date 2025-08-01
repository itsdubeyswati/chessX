import { PlayCard } from '@/components/Card';
import { Footer } from '@/components/Footer';
import { useThemeContext } from '@/hooks/useThemes';
import { THEMES_DATA } from '@/constants/themes';
import { useNavigate } from 'react-router-dom';

export const Landing = () => {
  const { theme } = useThemeContext();
  const currentTheme = THEMES_DATA.find((data) => data.name === theme);
  const navigate = useNavigate();

  const timeControls = [
    { time: '1+0', type: 'Bullet', description: 'Lightning fast' },
    { time: '3+0', type: 'Blitz', description: 'Quick & exciting' },
    { time: '5+0', type: 'Blitz', description: 'Perfect balance' },
    { time: '10+0', type: 'Rapid', description: 'Think it through' },
    { time: '30+0', type: 'Classical', description: 'Master level' },
  ];

  const stats = [
    { number: '47M+', label: 'Games played today' },
    { number: '95M+', label: 'Active players' },
    { number: '195', label: 'Countries represented' },
  ];

  return (
    <>
      {/* Hero Section */}
      <div className="max-w-full mt-0">
        <div className="flex flex-col md:flex-row w-full gap-x-8 items-center">
          <div className="w-full md:w-2/3 flex justify-center">
            {currentTheme ? (
              <img
                className="rounded-md w-full max-w-[565px] h-[565px] object-contain"
                src={`${currentTheme['board-image']}`}
                alt="chess-board"
              />
            ) : (
              <img
                className="rounded-md w-full max-w-[550px] h-[550px] object-contain"
                src="https://depositphotos.com/stock-photos/chess-board.html"
                alt="chess-board"
              />
            )}
          </div>
          <div className="w-full md:w-1/3 md:mt-0 mt-8">
            <PlayCard />
          </div>
        </div>
      </div>
      {/* Puzzle Section - Chess.com Style */}
      <div className="mt-8 bg-bgAuxiliary1 text-textMain rounded-lg shadow-lg overflow-hidden p-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-center mb-8 tracking-tight">Solve Chess Puzzles</h2>
          <button
            onClick={() => navigate('/puzzle')}
            className="bg-[#81B64C] hover:bg-[#6FA138] text-white px-10 py-4 rounded-xl font-bold text-xl transition-all duration-200 shadow-lg"
          >
            Solve Puzzles
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left side - Quote */}
          <div className="flex items-start space-x-4">
            <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
              <img
                src="https://images.chesscomfiles.com/uploads/v1/images_users/tiny_mce/SamCopeland/phpmeXx6V.png"
                alt="Hikaru Nakamura"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <blockquote className="text-lg text-textMain italic mb-3 leading-relaxed">
                "Puzzles are the best way to improve pattern recognition, and no site does it better."
              </blockquote>
              <div className="flex items-center space-x-2">
                <span className="bg-red-600 text-white px-2 py-1 rounded text-xs font-bold">GM</span>
                <div className="text-red-400 font-semibold">Hikaru Nakamura</div>
              </div>
            </div>
          </div>

          {/* Right side - Chess Board Image */}
          <div className="flex items-center justify-center">
            <div className="relative">
              <img src="/board_puzzles.png" alt="Chess Puzzle Board" className="w-80 h-80 object-contain rounded-lg" />
              <div className="absolute -top-1 -right-1 bg-yellow-500 text-black px-2 py-1 rounded text-xs font-bold">
                PUZZLE
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Lessons Section - Chess.com Style */}
      <div className="mt-8 bg-bgAuxiliary1 text-textMain rounded-lg shadow-lg overflow-hidden p-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-center mb-8 tracking-tight">Take Chess Lessons</h2>
          <button
            onClick={() => navigate('/learn')}
            className="bg-[#81B64C] hover:bg-[#6FA138] text-white px-10 py-4 rounded-xl font-bold text-xl transition-all duration-200 shadow-lg"
          >
            Start Lessons
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left side - Chess Board Image */}
          <div className="flex items-center justify-center">
            <div className="relative">
              <img src="/board_puzzles.png" alt="Chess Lessons Board" className="w-80 h-80 object-contain rounded-lg" />
              <div className="absolute -top-1 -right-1 bg-[#81B64C] text-white px-2 py-1 rounded text-xs font-bold">
                LESSON
              </div>
            </div>
          </div>

          {/* Right side - Quote */}
          <div className="flex items-start space-x-4">
            <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
              <img
                src="https://images.chesscomfiles.com/uploads/v1/images_users/tiny_mce/SamCopeland/phpmeXx6V.png"
                alt="Anna Rudolf"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <blockquote className="text-lg text-textMain italic mb-3 leading-relaxed">
                "Chess.com lessons make it easy to learn to play, then challenge you to continue growing."
              </blockquote>
              <div className="flex items-center space-x-2">
                <span className="bg-red-600 text-white px-2 py-1 rounded text-xs font-bold">IM</span>
                <div className="text-red-400 font-semibold">Anna Rudolf</div>
              </div>
            </div>
          </div>
        </div>
      </div>{' '}
      {/* Quick Play Section with Stats */}
      <div className="mt-16 bg-bgAuxiliary1 text-textMain w-full px-6 py-16 rounded-2xl">
        <h2 className="text-4xl font-bold text-center mb-4">Jump into a game</h2>
        <p className="text-center text-gray-400 mb-12 text-lg">Choose your time control and start playing instantly</p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 max-w-5xl mx-auto">
          {timeControls.map((control, index) => (
            <div
              key={index}
              onClick={() => navigate('/game/random')}
              className="bg-bgAuxiliary2 hover:bg-[#81B64C]/20 transition-all duration-300 ease-out p-6 rounded-xl cursor-pointer text-center border border-gray-700/50 hover:border-[#81B64C]/50 hover:shadow-lg hover:shadow-[#81B64C]/10 hover:scale-105"
            >
              <div className="text-3xl font-bold text-[#81B64C] mb-1">{control.time}</div>
              <div className="text-sm font-medium text-white mb-2">{control.type}</div>
              <div className="text-xs text-gray-400">{control.description}</div>
            </div>
          ))}
        </div>
      </div>
      {/* Stats Section */}
      <div className="mt-16 text-center">
        <h2 className="text-4xl font-bold text-white mb-6">The world plays here</h2>
        <p className="text-xl text-gray-400 mb-16">Join millions of chess enthusiasts from around the globe</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="text-5xl font-bold text-[#81B64C] mb-3 group-hover:text-[#6FA138] transition-colors duration-300">
                {stat.number}
              </div>
              <div className="text-lg text-gray-300 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};
