import React, {
  useEffect,
  useState,
} from 'react';

const App = () => {

  let [Data, setData] = useState([]);

  let fetchApi = async () => {
    try {
      let fetchData = await fetch("https://api.github.com/users");
      let finalData = await fetchData.json();
      setData(finalData);
    }
    catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchApi();
  }, [])

  return (
    <div>
      {
        Data.map((user) => {
          return (
            <div key={user.id}>
              <h3>{user.login}</h3>
              <img src={user.avatar_url} width="100" alt={user.login} />
            </div>
          )
        })
      }
    </div>
  )
}

export default App;