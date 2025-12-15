import logo from './logo.svg';
import './App.css';
import { useLayoutEffect, useState } from 'react';

function App() {
  const products = [
    {name: 'Photoshop', price:'$99.99'}, 
    {name: 'AdobeXD', price:'$75.33'}, 
    {name: 'Illustrator', price: '$55.65'}
  ]
  const actors = ['Salman Bhai', 'Salman Khan', 'Shahrukh Khan', 'Aamir Khan', 'Hrithik Roshan' ];
  const friends = ['Abdullah', 'Sakib', 'Rafsan', 'Riyad', 'Asif'];
  return(
    <div>
       <header>
        <p>I am react developer</p>
        <Counter></Counter>
        <Users></Users>

        <ul>
            {
             actors.map(actor => <li>{actor}</li>)
           }
        </ul>
        {
          products.map(product => <Products name={product.name} price={product.price}></Products>)
        }

      </header>
    </div>
  )    
}

function Products(props){
  const productStyle = {
    border: '1px solid gold', 
    borderRadius: '5px', 
    backgroundColor: 'purple',
    height: '200px',
    width: '200px',
    float: 'left',
    margin: '10px',
    color: 'white',
    padding: '20px'
  }
  console.log(props); 
  return (
    <div style = {productStyle}>
      <h1>{props.name}</h1>
      <h5>{props.price} </h5>
      <button>Buy Now</button>
    </div>
  )
}

function Counter(){
  const [count, setCount] = useState(10); 
  return (
    <div>

      <h1>Counter: {count}</h1>
      <button onClick = {() => setCount(count - 1)}>Decrease</button> 
      <button onClick = {() => setCount(count + 1)}>Increase</button>

    </div>
  )
}

function Users(){
  const [Users, setUsers] = useState([]); 
  useLayoutEffect( () => {
    fetch('https://jsonplaceholder.typicode.com/users')
    .then(res => res.json())
    .then(data => setUsers(data));
  }, [])
  return (
    <div>
      <h1>Dynamic Users: {Users.length}</h1>
      <ul>
        {
          Users.map(user => <li>{user.name} : {user.email}</li>)          
        }
      </ul>
    </div>
  )
}



export default App;
