// ===================conditional re-rendering===========
// import React from 'react';

// const Parent = () => {
//   let marks=20;
//   if(marks>200){
//     return <h1>laxmi is good girl she scores {marks}</h1>
//   }
//   else{
//     return <h1>laxmi is bad girl ☹️☹️☹️</h1>
//   }
// }

// export default Parent
// =====================turnary operator===================
import React from 'react';

const Parent = () => {
  let marks=50
  return (
    <div>
       <h1>laxmi scores{marks>300? "good":"bad"}marks</h1>
       <h1>laxmi scores{marks>300? "good":""}marks</h1>
       <h1>laxmi scores{marks>300? "good":false}marks</h1>
       <h1>laxmi scores{marks>300? "good":undefined}marks</h1>
       <h1>laxmi scores{marks>300? "good":null}marks</h1>
    </div>
  )
}

export default Parent