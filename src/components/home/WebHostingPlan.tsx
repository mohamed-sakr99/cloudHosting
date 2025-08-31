import { TiTick } from "react-icons/ti";

const WebHostingPlan = () => {
  return (
    <div className="flex flex-col items-center justify-center border rounded-lg shadow-lg m-3 w-3/4 p-4 bg-gray-200 md:w-2/4 lg:w-1/4">
      <h3 className="text-3xl font-bold text-purple-900">premium</h3>
      <strong className="text-3xl font-bold my-7 text-gray-700">
        $4.99 /mo
      </strong>
      <span className="bg-red  text-red-900 rounded-full px-2 py-1 font-semibold">
        20% OFF
      </span>
      <div className="">
        <h5 className="text-xl font-bold">Top Features</h5>
        <div className="flex items-center gap-2 text-green-700 mb-2">
          <TiTick /> 100 website
        </div>
        <div className="flex items-center gap-2 text-green-700 mb-2">
          <TiTick /> 100 GGB SSD Storage
        </div>
        <div className="flex items-center gap-2 text-green-700 mb-2">
          <TiTick /> Weekly Backups
        </div>
        <div className="flex items-center gap-2 text-green-700 mb-2">
          <TiTick /> unlimited band width
        </div>
        <div className="flex items-center gap-2 text-green-700 mb-2">
          <TiTick /> Free SSL
        </div>
        <div className="flex items-center gap-2 text-green-700 mb-2">
          <TiTick /> Free Email
        </div>
        <button className="border-gray-600 bg-gray-300 rounded-2xl w-full py-2 mt-4 hover:bg-gray-400 transition-colors">
          BUY NOW
        </button>
      </div>
    </div>
  );
};

export default WebHostingPlan;
