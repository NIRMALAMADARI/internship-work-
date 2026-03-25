// import React, { useState } from 'react';

// const Parent = () => {
//  let[name,Sname]=useState("rajkumar")
//  console.log(name);
//  console.log(Sname);
//   return (
//     <div>

//     </div>
//   );
// }
// export default Parent;
// ?==================================
// import React, { useState } from 'react';

// const Parent = () => {
//   let[student,setStudent]=useState({name:"dinga",age:20})
//   let updatetosheela={

//   }
//   return (
//     <div>
//         <h1>{student.name}-{student.age}</h1>
//     </div>
//   )
// }

// export default Parent
// !=======================================
import React, { useState } from 'react';

const Parent = () => {
  let[Fruits,setFruits]=useState(["Apple","Chikku","Banana"])
  let updateFruits=()=>{
      // setFruits([...Fruits.slice(1)])
      // setFruits([...Fruits,"watermelon"])
      // setFruits([...Fruits.sort()])
      // setFruits([Fruits.sort()])
      // setFruits([Fruits.slice(1)])
  }
  return (
    <div>
      <h1>{Fruits.join()}</h1>
      <button onClick={updateFruits}>updateFruits</button>
    </div>
  )
}

export default Parent