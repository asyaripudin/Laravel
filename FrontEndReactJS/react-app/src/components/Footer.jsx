import React from "react";

function Footer() {
  return (
    <footer>
      <div className="px-6 md:px-16 lg:px-24 xl:px-32 bg-black text-center text-white py-8">
        <h1>React App</h1>
        <p>&copy; {new Date().getFullYear()} React App. All rights reserved.</p>
        <p>Developer: A.Syaripudin</p>
        <p>(Full Stack Engineer/Developer)</p>
      </div>
    </footer>
  );
}

export default Footer;
