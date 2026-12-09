import { Link } from "react-router-dom";

export default function Header() {
    
  return (
    <header className="bg-[#405275]">
        <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex justify-start gap-4">
                <Link to="/">
                    <button className="px-6 py-2 text-white bg-[#43484C] cursor-pointer">
                        Home
                    </button>
                </Link>
                <Link to="/Hero">
                    <button className="px-6 py-2 text-white bg-[#43484c] cursor-pointer">
                        Hero
                    </button>
                </Link>
            </div>
        </div>
    </header>
  );
}