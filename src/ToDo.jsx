// export default function ToDo({ task, isDone }) {
//   return (
//     <div className='student'>
//         <h2>{task}</h2>
//         <p>Is Done: {isDone ? 'Yes' : 'No'}</p>
//     </div>
//   )
// }


// export default function ToDo({ task, isDone, time }) {
// if(isDone === true){
//     return <li>DOne: {task} {time}</li>
// }

// else{
//     return <li>Pending: {task}</li>
// }
// }


// export default function ToDo({ task, isDone, time }) {
//   return (
//     <div className='student'>
//         <h2>{task}</h2>
//         <p>Is Done: {isDone ? 'Yes' : 'No'}</p>
//         <p>Time: {time}</p>
//     </div>
//   )
// }

// conditional rendering : 3 ternary
// condition ? true : false 
// export default function ToDo({ task, isDone, time }) {
//     return isDone ? <li>DOne: {task} {time}</li> : <li>Not Done: {task}</li>
// }

// export default function ToDo({ task, isDone, time }) {
//     return  isDone ? <li>Done: {task}</li> : <li>Pending: {task} Time: {time}</li>
// }

// conditional rendering : 4 && operator
// condition && true
// export default function ToDo({ task, isDone, time }) {
//     return isDone && <li>Done Task: {task} {time}</li>
// }

// export default function ToDo({ task, isDone, time }) {
//     return isDone && <li>pass korci : {task} {time}</li>
// }

// conditional rendering : 5 || operator
// condition || false
// export default function ToDo({ task, isDone, time }) {
//     return isDone || <li>Pending Task: {task} {time}</li>
// }   


// export default function ToDo({ task, isDone, time }) {
//     return isDone || <li>Pending Task: {task} {time}</li>
// }

// export default function ToDo({ task, isDone, time }) {
 
//    if(isDone === true){
//     return null;
//    }
//     else{
//         return <li>Pending Task: {task} {time}</li>
//     }
// }

// export default function ToDo({ task, isDone, time }) {
//     if(isDone === true){
//         return null;
//     }
//     else {
//         return <li>Pending Task: {task} {time}</li>
//     }
// }


// conditional rendering : 6 use variable
// export default function ToDo({ task, isDone, time }) {
//     // const displayTime = time ? time : 'No time specified';
//     let listItem ;
//    if(isDone === true){
//     listItem = <li>Done Task: {task} Time:{time ? 'I am done' : 'Not DOne'}</li>;
//    }
//     else{
//         listItem = <li>Pending Task: {task} {time}</li>;
//     }
//     return listItem;    
//     }


export default function ToDo({ task, isDone, time }) {
    let listItem ;
   if(isDone === true){
    listItem = <li>Done Task: {task} Time:{time ? 'I am done' : 'Not DOne'}</li>;
   }
    else{
        listItem = <li>Pending Task: {task} {time}</li>;
    }


return listItem;
}