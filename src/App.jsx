
import Actor from './Actor';
import './App.css'
import Library from './Library';
import Singer from './Singer';
import ToDo from './ToDo';
function App() {

  const actors = ['aminul', 'tohur', 'john', 'doe'];

  const singers = [
    {id:1, name: 'Aminul', song: 'Song 1'},
    {id:2, name: 'Tohur', song: 'Song 2'},
    {id:3, name: 'John', song: 'Song 3'},
    {id:4, name: 'Doe', song: 'Song 4'},
  ];

  const books = [
    {id: 1, name: 'Physics', author: 'Aminul', price: 500},
    {id: 2, name: 'Chemistry', author: 'Tohur', price: 600},
    {id: 3, name: 'Biology', author: 'John', price: 700},
    {id: 4, name: 'Mathematics', author: 'Doe', price: 800},
  ];

  // const time = 50;

  return (
    <>
       <h1>React Explore Concepts</h1>
        <Library books={books}></Library>
       {
        actors.map(actor => <Actor key={actor} actor={actor}></Actor>)
       }

       {
        singers.map(singer => <Singer key={singer.id} singer={singer}></Singer>)
       }

    {/* <ToDo task="Learn React" isDone={true} time={time}></ToDo>
    <ToDo task="Revise JS" isDone={false} time={time}></ToDo>
    <ToDo task="Take a shower" isDone={true} ></ToDo>
 */}


       {/* <Tohur dream="Miloniear"></Tohur>
       <Aminul dreams="Web Development"></Aminul>
       <Developer name="John"></Developer>

       <Person></Person>
       <Student></Student>
       <Student></Student>
       <Student></Student>
        <Sports></Sports>
        <Sports></Sports>
        <Sports></Sports>
        <Football></Football>
        <Player></Player>
        <Player2 ></Player2>
        <Player2 name="Aminul" runs="100"></Player2>
        <Player2 name="John" runs="50"></Player2> */}
    </>
 

   
  )
}

export default App
  
function Player2({ name, runs }) {
  return (
    <div className='student'>
      <h3>Name: {name}</h3>
      <p>Runs: {runs}</p>
    </div>
  )
}


function Player(){
  return (
    <div>
      <h3>Name: </h3>
      <p>Runs: </p>
    </div>
  )
}

function Aminul(props){
  console.log(props);     
  return (
    <div style={{
      border: '2px solid blue',
      borderRadius: '20px',
      margin: '20px',
    }}>
      <h2>Aminul: {props.dreams}</h2>
      <p>Web Developer</p>
    </div>
  )
}


function Tohur(props){
  console.log(props);
  return (
    <div style={{
      border: '2px solid red',
      borderRadius: '20px',
      margin: '20px',
    }}>
      <h2>Tohur:{props.dream}</h2>
      <p>Digital Marketing</p>
    </div>
  )
}

 function Developer(props){
  console.log(props);
  return (
    <div style={{
      border: '2px solid green',
      borderRadius: '20px',
      margin: '20px',
    }}>
      <h2>Developer: {props.name}</h2>
      <p>Writing Code</p>
    </div>
  )
 }

 function Person(){

  const personStyle = {
    color: 'blue',
    textAlign: 'center',
  }
  const age = 17;
  const name = "John Doe";
      return (
        <p style={personStyle}>My name is {name} and I am {age} years old.</p>
      )
    }

    function Sports(){
      return (
    <div>
      <h2>Cricket</h2>
      <p>Playing And Losing</p>
    </div>
      )
    }


    function Football(){
      return (
    <div>
      <h2>Football</h2>
      <p>Playing And Losing</p>
    </div>
      )
    }

    function Student(){
  return (
    <div className='student'>
      <h2>Name: </h2>
      <p>Dept: </p>
    </div>
  )
    }
