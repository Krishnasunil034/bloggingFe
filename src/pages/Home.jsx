import React, { useState } from "react";
import { getUserDetails, registerUser } from "../services/allApi";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
const Home = () => {
  const [userdata, setUserdata] = useState({
    title: "",
    content: "",
    author: "",
    date: "",
    tags: "",
  });

  const [getData, setGetData] = useState([]);

  const addClick = async () => {
    try {
      let apiResponse = await registerUser(userdata);

      if (apiResponse.status === 200) {
        alert("Data successfully added");

        setUserdata({
          title: "",
          content: "",
          author: "",
          date: "",
          tags: "",
        });

    getUserData()
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong while adding data");
    }
  };

  const getUserData = async () => {
    try {
      let apiResponse = await getUserDetails();

      if (apiResponse.status === 200) {
        setGetData(apiResponse.data);
      } else {
        alert("Error occurred");
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong while getting data");
    }
  };

  return (
    <>
    <center>  <div className=" p-6 bg-warning">
        <div>
          {" "}
          <input
            onChange={(e) =>
              setUserdata({ ...userdata, title: e.target.value })
            }
            value={userdata.title}
            className="mt-3 p-2 w-25"
            placeholder="title"
            type="text"
          />
        </div>
        <div>
          {" "}
          <input
            onChange={(e) =>
              setUserdata({ ...userdata, content: e.target.value })
            }
            value={userdata.content}
            className="mt-3 p-2 w-25"
            placeholder="content"
            type="text"
          />
        </div>
        <div>
          <input
            onChange={(e) =>
              setUserdata({ ...userdata, author: e.target.value })
            }
            value={userdata.author}
            className="mt-3 p-2 w-25"
            placeholder="author"
            type="text"
          />
        </div>
        <div>
          {" "}
          <input
            onChange={(e) => setUserdata({ ...userdata, date: e.target.value })}
            value={userdata.date}
            className="mt-3 p-2 w-25"
            placeholder="date"
            type="text"
          />
        </div>
        <div>
          {" "}
          <input
            onChange={(e) => setUserdata({ ...userdata, tags: e.target.value })}
            value={userdata.tags}
            className="mt-3 p-2 w-25"
            placeholder="tags"
            type="text"
          />
        </div>
      <center>  <button onClick={addClick} className="mt-3 btn btn-success">
          submit
        </button></center>
      </div></center>

      {getData.length > 0 ? (
        <div className="d-flex gap-5 flex-wrap">
          {getData.map((eachData) => (
            <Card key={eachData._id} style={{ width: "18rem" }}>
              <Card.Body>
                <Card.Title>{eachData.title}</Card.Title>

                <Card.Text>
                  <span>content: {eachData.content}</span>
                  <br />
                  <span>author: {eachData.author}</span>
                  <br />
                  <span>date: {eachData.date}</span>
                  <br />
                  <span>tags: {eachData.tags}</span>
                </Card.Text>

                <Button variant="danger">Delete</Button>

                <Button variant="warning" className="ms-2">
                  Edit
                </Button>
              </Card.Body>
            </Card>
          ))}
        </div>
      ) : (
        <h1>No data added</h1>
      )}
    </>
  );
};

export default Home;
