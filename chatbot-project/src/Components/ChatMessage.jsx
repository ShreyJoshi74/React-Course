 import './ChatMessage.css'

 export function ChatMessage({message,sender}){

    
    //const message = props.message;
    //const sender = props.sender;
    // if(sender === "user"){
    //   return (
    //     <div>
    //       {message}
    //        <img src = "user.png" width = "50"/>

    //       </div>
    //   );
    
    
    return( 
      <div className = {sender === 'user' ? 'chat-message-user' : 'chat-message-robot'}>
        {sender === 'robot' && (
          <img 
            className = "chat-message-profile"
            src = "public/robot.png" width = "50" />
        )}
        <div className="chat-message-text">
         {message}
        </div>

        {sender === 'user' && (
          <img 
            className = "chat-message-profile"
            src = "public/user.png" width = "50"/>
        )}
          

      </div>
    );
  }