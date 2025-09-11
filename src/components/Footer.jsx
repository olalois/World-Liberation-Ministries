import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-offwhite-light text-zinc-900 py-1">
            <div className="container mx-auto text-center">
                <p>&copy; {new Date().getFullYear()} Modern Church. All rights reserved.</p>
                <div className="flex justify-center space-x-4 mt-2">
                    <a href="https://web.facebook.com/solomon.braimoh" target="_blank" rel="noopener noreferrer" className="hover:text-black">Facebook</a>
                    <a href="https://www.linkedin.com/in/solomon-braimoh-b142bb184/" target="_blank" rel="noopener noreferrer" className="hover:text-black">LinkedIn</a>
                    <a href="https://www.instagram.com/solomon.braimoh/" target="_blank" rel="noopener noreferrer" className="hover:text-black">Instagram</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;