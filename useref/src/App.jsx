// import './index.css';

// import React, {
//   useRef,
//   useState,
// } from 'react';

// import {
//   FaCirclePlay,
//   FaRegCirclePause,
// } from 'react-icons/fa6';

// import video from './assets/videoplayback (1).mp4';

// const App = () => {
//   let[Text,setText]=useState("")
//   let videoRef=useRef(null)
//   let videoPlay=()=>{
//     setText("your video playing")
//     videoRef.current.play()
//   }
//   let videoPause=()=>{
//     setText("your video paused")
//     videoRef.current.pause()
//   }
//   return (
    
//     <div className="video-container">
//       <video className="video" src={video} ref={videoRef}></video>
//       <button className="play-btn" onClick={videoPlay}><FaCirclePlay /></button>
//       <button className="play-btn" onClick={videoPause}><FaRegCirclePause/></button>
//      <div>
//       <h1 className='h1'>{Text}</h1>
//      </div>
//     </div>
//   )
// }

// export default App
// ?========================================ex1:-change text===============================
// import React, { useState } from 'react';

// const App = () => {
//   let[Text,setText]=useState(true)
//   let changeText=()=>{
//     setText(!Text)
  
//   }
 
//   return (
//     <div>
//       {Text==true && <h1>hello</h1>}
//       {Text==false && <h1>hi i am react</h1>}
//       <h1>{changeText}</h1>
//       <button onClick={changeText}>{changeText ? "changeText":""}</button>
//     </div>
//   )
// }

// export default App
// ?========================================ex2:-change text===============================
// import React, { useState } from 'react';

// const App = () => {
//   let[Text,setText]=useState("");
//   let changeText=(e)=>{
//     setText(e.target.value)
  
//   }
 
//   return (
//     <div>
//       <input type="text" value ={Text} onChange={changeText}/>
//       <button onclick="{changeText}">click</button>
//       <h1>Type-text:-{Text}</h1>
      
//     </div>
//   )
// }

// export default App
// ====================================== focus =================================
import React, { useRef } from 'react';

const App = () => {
  let inputRef =useRef(null)
  let inputFocus=()=>{
    inputRef.current.focus()
  }
  return (
    <div>
      <input type="text" ref={inputRef} placeholder='enter your name'/>
      <button onClick={inputFocus}>click me</button>
    </div>
  )
}

export default App