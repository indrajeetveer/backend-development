import React, { useEffect, useState } from "react";
import axiox from "axios";

const App = () => {
  const [userdata, setuserdata] = useState([]);

  const getData = async () => {
    const response = await axiox.get("http://localhost:5000/api/userData");
    const data = response.data.userData;
    setuserdata(data);
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <div className="m-10 relative flex gap-10 flex-wrap">
        {userdata.map((data, id) => {
          return (
            <div
              key={id}
              className="relative h-[410px] w-[300px] rounded-xl bg-gray-100"
            >
              <div className="h-[100px] w-[298px] bg-linear-to-tr from-indigo-500 via-purple-500 to-pink-500 rounded-t-xl "></div>
              <div className="absolute left-1/2 -translate-x-1/2 top-[50px]">
                <img
                  className="h-[100px] w-[100px] rounded-[50%] border-4 border-amber-50"
                  src={data.imgurl}
                  alt="img"
                />
              </div>
              <div className="mt-[50px] font-bold text-xl text-center">
                <h1>{data.name}</h1>
                <h3 className="text-[17px] text-blue-300 font-semibold">
                  {data.position}
                </h3>
              </div>

              <div className="px-5 text-center py-3 font-medium">
                <p>{data.description}</p>
              </div>

              <div className="flex gap-3 text-[12px] px-[20px] font-semibold  ">
                <div>
                  <h4>{data.email}</h4>
                </div>
                <div>
                  <h4>{data.location}</h4>
                </div>
              </div>

              <div className=" border border-sky-200 m-3"></div>

              <div className="flex justify-center gap-3">
                <div className="h-[60px] w-[80px] bg-gray-200 rounded flex flex-col text-center ">
                  <h3 className="font-bold mt-1 text-xl ">{data.Projects}</h3>
                  <p className="text-[13px]">Projects</p>
                </div>

                <div className="h-[60px] w-[80px] bg-gray-200 rounded">
                  <div className="h-[60px] w-[80px] bg-gray-200 rounded flex flex-col text-center ">
                    <h3 className="font-bold mt-1 text-xl ">
                      {data.followers}
                    </h3>
                    <p className="text-[13px]">Follower</p>
                  </div>
                </div>
                <div className="h-[60px] w-[80px] bg-gray-200 rounded">
                  <div className="h-[60px] w-[80px] bg-gray-200 rounded flex flex-col text-center ">
                    <h3 className="font-bold mt-1 text-xl ">{data.Rating}</h3>
                    <p className="text-[13px]">Rating</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default App;
