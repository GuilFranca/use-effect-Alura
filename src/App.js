import './App.css';
import { useEffect, useState } from 'react';

function App() {

  const [racas, setRacas] = useState([])
  const [search, setSearch] = useState("")

  useEffect(() => {
    fetch('http://localhost:8080/doguinhos')
      .then(response => response.json())
      .then(data => {
        // console.log(data);
        setRacas(data);
      });
  }, []);

  useEffect(() => {
    if (search && search.length > 3) {
      fetch('http://localhost:8080/doguinhos?nome=' + search)
        .then(response => response.json())
        .then(data => {
          console.log(search);
          console.log("search data", data);
          setRacas(data);
        });
    }
  }, [search]);

  return (
    <div className='App'>
      <h1>Bem vindo aos doguinhos!</h1>
      <h4>Confira abaixo uma lista de raças de cachorros</h4>
      <input placeholder='Buscar por raça' onChange={event => setSearch(event.target.value)}></input>
      <ul>
        {racas.map(raca => <li key={raca.nome}>{raca.nome}</li>)}
      </ul>
    </div>
  );
}

export default App;
