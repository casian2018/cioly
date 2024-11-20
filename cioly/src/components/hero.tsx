import exp from "constants";

const Hero: React.FC = () => {
  return (
    <div>
      <div className="flex flex-wrap">
        <div className="w-full sm:w-8/12 mb-10">
          <div className="container mx-auto h-full sm:p-10">
            <header className="container px-4 lg:flex mt-10 items-center h-full lg:mt-0">
              <div className="w-full">
                <h1 className="text-4xl lg:text-6xl font-bold">
                  Gaseste-ti <span className="text-yellow-700">Gustul</span> Mancarii cu Meniul Nostru
                </h1>
                <div className="w-20 h-2 bg-yellow-700 my-4"></div>
                <p className="text-xl mb-10">
                  Doar la noi veti gasi cele mai bune preparate culinare, pregatite cu dragoste. <br />
                  Doar la noi veti gasi si ciorba de strudel, un preparat unic in lume.
                </p>
                <a className="bg-yellow-500 text-white text-2xl font-medium px-4 py-2 rounded shadow" href="/products">
                  Vezi meniul nostru
                </a>
              </div>
            </header>
          </div>
        </div>
        <img
          src="https://images.unsplash.com/photo-1536147116438-62679a5e01f2?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=634&q=80"
          alt="Leafs"
          className="w-full h-48 object-cover sm:h-screen sm:w-4/12"
        />
      </div>
    </div>
  );
};

export default Hero;
