import { useCallback, useEffect, useState } from "react";
import {ToastContainer ,toast} from "react-toastify"

const urlData = [
  {
    lable: "Illustration",
    value: "illustration",
    url: "https://api.dicebear.com/7.x/avataaars/svg?seed=",
  },
  {
    lable: "Cartoon",
    value: "cartoon",
    url: "https://api.dicebear.com/7.x/adventurer/svg?seed=",
  },
  {
    lable: "Sketchy",
    value: "sketchy",
    url: "https://api.dicebear.com/7.x/croodles/svg?seed=",
  },
  {
    lable: "Robots",
    value: "robots",
    url: "https://api.dicebear.com/7.x/bottts/svg?seed=",
  },
  {
    lable: "Art",
    value: "art",
    url: "https://api.dicebear.com/7.x/pixel-art/svg?seed=",
  },
  // {
  //   lable: "Male",
  //   value: "male",
  //   url: "https://randomuser.me/api/portraits/men",
  // },
  // {
  //   lable: "Female",
  //   value: "female",
  //   url: "https://randomuser.me/api/portraits/women",
  // },
];

const App = () => {
  const [option, setOption] = useState("robots");
  const [src, setsrc] = useState(null);


  const imageGenerator = () => {
    const r = Math.floor(Math.random() * 99 + 1);
    return r;
    // console.log(r);
  };

  const genrate = useCallback(() => {
    const obj = urlData.find((item) => item.value === option);
    const url = obj.url;
    if (option === "male" || option === "female") {
      const image12 = `${url}/${imageGenerator()}.jpg`;
      setsrc(image12);
    }else{
      const imageAvatar = Date.now();
      const imageurl = `${url}${imageAvatar}`;
      setsrc(imageurl);
    }
  },[option]);

  const handelchange = (e) => {
    const val = e.target.value;
    setOption(val);
  };

  const imageCopy = (url) => {
    navigator.clipboard.writeText(url);
    toast.success("image url copied",{position:"top-center"})
  };

  const imageDownload = () => {
    let a = document.createElement("a");
    a.href = src;
    a.download = src;
    a.target = "_blank";
    a.click();
    a.remove;
  };

  useEffect(() => {
    genrate();
  }, [genrate]);

  return (
    <div className=" flex justify-center items-center h-screen bg-linear-to-br via-indigo-900 to-slate-300 ">
      <div className="w-[400px] h-[450px] bg-linear-to-br via-gray-400 to-gray-700 rounded-2xl p-10 shadow-xl shadow-white border-2 border-white">
        <div className="flex flex-col items-center gap-3">
          <img
            src={src || "vite.svg"}
            alt=""
            className="h-32 w-32 rounded-full shadow-xl shadow-slate-600 border-2 border-white"
          />
          <div className="flex justify-center flex-col w-full items-center font-bold text-white">
            <h1>Avatar Genretion</h1>
            <p>Lorem ipsum dolor, sit consecteturs?</p>
          </div>
          <div className="w-full space-y-2">
            <select
              className="bg-slate-700 w-full text-white p-2 rounded"
              value={option}
              onChange={handelchange}
            >
              {urlData.map((item, index) => (
                <option key={index} value={item.value}>
                  {item.lable}
                </option>
              ))}
            </select>
            <div className="bg-slate-700 w-full text-white p-2 rounded text-wrap">
              {src}
            </div>
          </div>
          <div className="flex gap-2 w-full ">
            <button onClick={genrate} className="bg-blue-500 p-2 rounded-xl text-white flex-1 hover:scale-105 transition-transform">
              Change
            </button>
            <button onClick={imageDownload} className="bg-green-500 p-2 rounded-xl text-white flex-1 hover:scale-105 transition-transform">
              Download
            </button>
            <button onClick={()=>imageCopy(src)} className="bg-red-500 p-2 rounded-xl text-white flex-1 hover:scale-105 transition-transform">
              Copy
            </button>
          </div>
        </div>
      </div>
      {/* <Toastcontainer/> */}
      <ToastContainer/>
    </div>
  );
};

export default App;
