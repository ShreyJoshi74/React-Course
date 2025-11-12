import { useState } from 'react'
import './App.css'
import { ChatInput } from './Components/ChatInput';
import ChatMessages from './Components/ChatMessages';



 
 

 function App(){
    
    const [chatMessages,setChatMessages] = useState(
      [
      {
       message : "Hello Chatbot" ,
       sender : "user",
       id : 'id1'
      },
      {
        message : "Hello  How can i help you?",
         sender : "robot",
         id : 'id2'
      },
      {
        message : "can you get me todays date?",
         sender : "user",
         id : 'id3'
      },
      {
        message :  "Today is Sept 27",
         sender : "robot",
         id : 'id4'
      }
    ]
    );
    //const [chatMessages,setChatMessages] = array;
    //const chatMessages = array[0];
    //const setChatMessages = array[1];
      

    
    
    // const chatMessageComponents = chatMessages.map((chatMessage) =>{
    //     return (
    //       <ChatMessage 
    //         message = {chatMessage.message}
    //         sender = {chatMessage.sender}
    //       />
    //     )
    //   });
    

    return (
      <div className = "app-container"> 
        
        
        <ChatMessages
          chatMessages = {chatMessages}
          
        />
        <ChatInput 
          chatMessages = {chatMessages}
          setChatMessages = {setChatMessages}
        />
        
      </div>
    )
    

  
  }

export default App
