import axios from "axios";


const axiosConfig = async (method, url, reqBody) => {
  let ConfigObj = {
    method: method,
    url: url,
    data: reqBody,
  };
  return await axios(ConfigObj)
    .then((res) => {
      return res;
    })
    .catch((err) => {
      return err;
    });

};

export default axiosConfig;