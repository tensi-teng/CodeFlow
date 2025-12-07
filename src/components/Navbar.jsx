import { Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {

    const [HamburgerisOpen, HamburgersetIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-slate-950/20 backdrop-blur-smq">
            <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-14 md:h-20">
                    <div className="flex items-center space-x-1 group cursor-pointer">
                        <div>
                            <img src="/logo.png" className="w-6 h-6 sm:w-8 sm:h-8" alt="flow" />
                        </div>
                        <span className="font-medium text-md sm:text-xl md: text-2xl">
                            <span className="text-white">Work</span>
                            <span className="text-blue-400">Flow</span>
                        </span>
                    </div>

                    {/* nav links */}
                    <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
                        <a 
                        href="#feature" 
                        className="text-gray hover:text-white lg: text-base">
                            Features
                        </a>

                        <a 
                        href="#pricing" 
                        className="text-gray hover:text-white lg: text-base">
                            Pricing
                        </a>

                        <a href="#testimonials" 
                        className="text-gray hover:text-white lg: text-base">
                            Testimonials
                        </a>

                    </div>

                    <button className="md:hidden items-center p-2 text-gray-300 hover:text-white" 
                    onClick={() => HamburgersetIsOpen((prev) => !prev)}>
                        
                        {HamburgerisOpen ?(
                            <X className="w-5 h-5 sm:w-6  sm:h-6" />
                        ) : (
                        <Menu className="w-5 h-5 sm:w-6  sm:h-6" />
                        )}

                    </button>
                </div>
            </div>

            {/* mobile menu */}
            { HamburgerisOpen && (
                <div className="md:hidden bg-slate-900/90 backdrop-blur-lg border-t border-slate-800 animate-in slide-in-from-top duration-500">
                    <div className="px-4 py-4 sm:py-6 space-y-3 s:space-y-4">
                        <a 
                        href="#feature" 
                        className="block text-gray hover:text-white lg: text-base"
                        onClick={() => HamburgersetIsOpen(false)}>
                            Features
                        </a>

                        <a 
                        href="#pricing" 
                        className="block text-gray hover:text-white lg: text-base"
                        onClick={() => HamburgersetIsOpen(false)}>
                            Pricing
                        </a>

                        <a href="#testimonials" 
                        className="block text-gray hover:text-white lg: text-base"
                        onClick={() => HamburgersetIsOpen(false)}>
                            Testimonials
                        </a>                        
                    </div>
            
                </div>
            )
            }
        </nav>
    );
};

export default Navbar;
