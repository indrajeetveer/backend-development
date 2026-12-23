import React, { useEffect, useState } from "react";
import axiox from "axios";

const App = () => {
  const [userdata, setuserdata] = useState([]);

  const [editID, seteditID] = useState(null);
  const [editData, seteditData] = useState([
    {
      location: "",
      email: "",
    },
  ]);

  const getData = async () => {
    const response = await axiox.get("https://backend-development-4-zgyi.onrender.com/api/userData");
    const data = response.data.userData;
    setuserdata(data);
  };

  useEffect(() => {
    getData();
  }, []);

  function handlesubmit(e) {
    e.preventDefault();

    if (editID) {
      axiox
        .patch(`https://backend-development-4-zgyi.onrender.com/api/userData/${editID}`, {
          location: editData.location,
          email: editData.email,
        })
        .then((res) => {
          console.log(res.data);
        });
      alert("User updated successfully");

      seteditID(null);
      seteditData({
        location: "",
        email: "",
      });
    } else {
      const {
        imgurl,
        name,
        position,
        description,
        location,
        email,
        Project,
        followers,
        Rating,
      } = e.target.elements;

      axiox
        .post("https://backend-development-4-zgyi.onrender.com/api/userData", {
          imgurl: imgurl.value,
          name: name.value,
          position: position.value,
          description: description.value,
          location: location.value,
          email: email.value,
          Projects: Project.value,
          followers: followers.value,
          Rating: Rating.value,
        })
        .then((res) => {
          console.log(res.data);
          getData();
        });
    }
  }

  function HandleDelete(id) {
    axiox
      .delete(`https://backend-development-4-zgyi.onrender.com/api/userData/${id}`)
      .then((res) => {
        console.log(res.data);
        getData();
      })
      .catch((error) => {
        console.log(error);
      });
  }

  function handleEdit(data) {
    seteditID(data._id);

    seteditData({
      location: data.location,
      email: data.email,
    });
  }

  // const handleUpdate = async (e) => {
  //   e.preventDefault();

  //   try {
  //     await axiox.patch(`http://localhost:5000/api/userData/${editID}`, {
  //       location: editData.location,
  //       email: editData.email,
  //     });

  //     alert("User updated successfully");

  //     getData();

  //     seteditID(null);
  //     seteditData({
  //       location: "",
  //       email: "",
  //     });
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  return (
    <>
      <div className="m-10 relative flex gap-10 ">
        <form
          className="flex flex-col gap-2 font-semibold"
          onSubmit={handlesubmit}
        >
          <input
            className="border p-1 rounded"
            type="text"
            placeholder="Enter the img URL "
            name="imgurl"
          />
          <input
            className="border p-1 rounded"
            type="text"
            name="name"
            placeholder="name"
          />
          <input
            className="border p-1 rounded"
            type="text"
            name="position"
            placeholder="Enter the position"
          />
          <input
            className="border p-1 rounded"
            type="text"
            name="description"
            placeholder="Enter the description"
          />
          <input
            className="border p-1 rounded"
            type="text"
            name="location"
            value={editData.location}
            onChange={(e) => {
              seteditData({
                ...editData,
                location: e.target.value,
              });
            }}
            placeholder="Enter the location"
          />
          <input
            className="border p-1 rounded"
            type="email"
            name="email"
            value={editData.email}
            onChange={(e) => {
              seteditData({
                ...editData,
                email: e.target.value,
              });
            }}
            placeholder="Enter the email"
          />
          <input
            className="border p-1 rounded"
            type="number"
            name="Project"
            placeholder="Enter the Project Number"
          />
          <input
            className="border p-1 rounded"
            type="number"
            name="followers"
            placeholder="Enter the followers"
          />
          <input
            className="border p-1 rounded"
            type="number"
            name="Rating"
            placeholder="Enter the Rating"
          />
          <button className="p-1 rounded bg-sky-300 text-white">
            {editID ? "Update user" : "Submit"}
          </button>

          {editID && (
            <button
              type="button"
              className="p-1 rounded bg-gray-400 text-white"
              onClick={() => {
                seteditID(null);

                seteditData({
                  location: "",
                  email: "",
                });
              }}
            >
              Cancel
            </button>
          )}
        </form>

        {/* PATCH FORM - Update Selected User */}
        {/* {editID && (
          <form onSubmit={handleUpdate}>
            <h2>Edit User Details</h2>

            <input
              type="text"
              placeholder="Enter Location"
              value={editData.location}
              onChange={(e) =>
                seteditData({
                  ...editData,
                  location: e.target.value,
                })
              }
            />

            <input
              type="email"
              placeholder="Enter Email"
              value={editData.email}
              onChange={(e) =>
                seteditData({
                  ...editData,
                  email: e.target.value,
                })
              }
            />

            <button type="submit">Update</button>

            <button type="button" onClick={() => seteditID(null)}>
              Cancel
            </button>
          </form>
        )} */}

        {userdata.map((data) => {
          return (
            <div
              key={data._id}
              className="relative h-[410px] w-[300px] rounded-xl bg-gray-100"
            >
              <div className="h-[100px] w-[298px] bg-linear-to-tr from-indigo-500 via-purple-500 to-pink-500 rounded-t-xl ">
                <button
                  className="rounded p-2 bg-red-600 text-white "
                  type="button"
                  onClick={() => HandleDelete(data._id)}
                >
                  Delete
                </button>

                <button
                  className="rounded p-2 bg-sky-600 text-white "
                  type="button"
                  onClick={() => handleEdit(data)}
                >
                  Edit
                </button>
              </div>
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
