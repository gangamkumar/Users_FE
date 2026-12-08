import React, { useEffect, useState } from "react";
import { addUser, getAllUsers } from "./services/AllApis";
import { toast } from "react-toastify";


const Home = () => {
  const [users, setUsers] = useState([]);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("");
  const [userId, setUserId] = useState(null);

  const getData = async () => {
    try {
      const apiResponse = await getAllUsers();
      setUsers(apiResponse.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

const onAddClick = async () => {

  const reqBody = {
    first_name: firstName,
    last_name: lastName,
    email: email
  };

  try {
      apiResponse = await addUser(reqBody);

        if (apiResponse.status === 201) {
          let newUser = {
            ...reqBody,
            id: apiResponse.data.id,
            avatar: "https://reqres.in/img/faces/1-image.jpg",
          };

          setUsers([...users, newUser]);

          toast.success("User added successfully");
    }

  } catch (error) {
    console.log(error);
    toast.error("Something went wrong while adding")
  }
};

  const onDeleteClick = async (id) => {
    try {
      let apiResponse = await deleteUser(id);

      if (apiResponse.status === 204) {
        toast.success("User deleted successfully");

        let remaining_Users = users.filter((user) => {
          return user.id !== id;
        });

        setUsers(remaining_Users);
      }
    } catch (error) {
      console.log(error);
      toast.error("Error deleting user");
    }
  };


  return (
    <div className=" bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">User Management</h1>

      <div className="bg-white p-6 rounded-lg w-100 mx-auto mb-8">
        <form onSubmit={onAddClick} className="space-y-5">
          <input
            type="text"
            placeholder="Enter ID"
            className="w-full border border-gray-300 rounded-md p-3"
          />

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-md p-3"
          />

          <input
            type="text"
            placeholder="Enter First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="w-full border border-gray-300 rounded-md p-3"
          />

           <input
            type="text"
            placeholder="Enter Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="w-full border border-gray-300 rounded-md p-3"
          />


          <button
            type="submit"
            className="bg-green-600 ms-25 mt-3 text-white px-6 py-2 rounded-md"
          >
            Add User
          </button>
        </form>
      </div>

      <div >
        <h1 className="text-2xl font-semibold mb-5">Users List</h1>

        <div className="grid grid-cols-3 gap-5">
          {users.map((item) => (
            <div key={item.id} className="bg-white rounded-lg p-5">
              <img
                src={item.avatar}
                alt="User Avatar"
                className="w-20 h-20 object-cover mb-4"
              />

              <h1 className="text-lg font-bold mb-3">
                {item.first_name} {item.last_name}
              </h1>

              <p className="text-gray-600 mb-2">Email: {item.email}</p>

              <p className="text-gray-500 mb-4">ID: {item.id}</p>

              <div className="flex gap-3">
                <button className="bg-blue-500 text-white px-4 py-2 rounded-md">
                  Edit
                </button>

                <button onClick={onDeleteClick} className="bg-red-600 text-white px-4 py-2 rounded-md">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;