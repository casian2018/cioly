const Nav: React.FC = () => {
  return (
    <nav>
      <div className="w-full py-3 border-b fixed bg-white">
        <div className="flex justify-between px-20 items-center font-semibold">
          <div>
            <a href="/" className="text-2xl">CIOLY</a>
          </div>
          <div className="flex xl:gap-10 md:gap-8  gap-2">
            <a href=""></a>
          </div>
          <div>
            <a className="py-2 px-6 font-semibold" href="/cart">
              Cart
            </a>
            <a className="py-2 px-6 bg-black text-white rounded-3xl font-semibold" href="/products">
              Products
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
