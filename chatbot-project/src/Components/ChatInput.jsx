import { useState } from "react";
import {Chatbot} from 'supersimpledev';
import './ChatInput.css';

export function ChatInput({chatMessages, setChatMessages}) {
     const [prompt,setPrompt] = useState('');
    function saveInputText(mess){
      setPrompt(mess.target.value);

    }

    function sendPrompt(){
      // setChatMessages(
      //   [...chatMessages,
      //   {
      //     message: prompt,
      //     sender:'user',
      //     id: crypto.randomUUID()
      //   }
      // ]
      // );

      const response = Chatbot.getResponse(prompt);

      setChatMessages(
        [...chatMessages,
          {
            message: prompt,
            sender : 'user',
            id : crypto.randomUUID()
          },
          {
            message: response,
            sender : 'robot',
            id : crypto.randomUUID()
          }
        ]
      );

    

      console.log(response);

      setPrompt('');
    }
    return (
      <>
        <div className = "chat-input-container">
        <input 
          className = 'chat-input'
          placeholder="Send a message to Chatbot" 
          size="30" 
          onChange = {saveInputText}
          value = {prompt}
        />
        <button className = "send-button" onClick = {sendPrompt}>Send</button>
        </div>
      </>
    );
  } 

  