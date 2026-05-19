import './dashboard.css';
import { useEffect, useRef, useState } from "react";
import Img1 from "../assets/img1.jpg";
import tutorialsdev from "../assets/tutorialsdev.png";
import Input from "../chat/input";
import { io } from 'socket.io-client';

const Dashboard = () => {

  const localUsers = [
    {
      fullName: "Sasa",
      email: "samuel.santiago95@gmail.com",
      id: "user-101",
    },
    {
      fullName: "Charlie",
      email: "Charlie@gmail.com",
      id: "user-202",
    },
    {
      fullName: "Juan",
      email: "Juano@gmail.com",
      id: "user-303",
    },
  ];

  const [user, setUser] = useState(localUsers[0]);
  const [conversations, setConversations] = useState([]);
  const [activeConversation, setActiveConversation] = useState({});
  const [message, setMessage] = useState("");
  const [users, setUsers] = useState(localUsers);
  const [socket, setSocket] = useState(null)
  const messageRef = useRef(null);
  const [someoneIsTypping, setSomeoneIsTypping] = useState({});

  useEffect(() => {
    setSocket(io('http://localhost:2030'));
  }, []);

  useEffect(() => {
    socket?.on('broadcast_message', data => {
      setActiveConversation(prev => ({
				...prev,
				messages: [...prev.messages, { sender: data.sender, senderName: data.senderName, message: data.message }]
			}));
    });

    socket?.on('broadcast_someone_is_typing', data => {
      setSomeoneIsTypping({
        conversationId: data?.conversationId,
        userIsTypping: data?.userIsTypping,
        userId: data?.userId
      });
    });
  }, [socket]);

  useEffect(() => {
    setActiveConversation([]);
    const conversationsUrl = 'http://localhost:2030/getMockConversations';
    const params = new URLSearchParams({ requester: user.id }).toString();
    fetch(`${conversationsUrl}?${params}`)
      .then(response => response.json())
      .then(dataConversations => setConversations(dataConversations?.data || []))
      .catch(error => console.error({ error }));
  }, [user]);

  useEffect(() => {
    messageRef?.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeConversation?.messages]);


  let fetchMessages = async (conversationId, members) => {
    const conversationsUrl = 'http://localhost:2030/getMockMessages';
    const params = new URLSearchParams({ conversationId: conversationId }).toString();
    fetch(`${conversationsUrl}?${params}`)
      .then(response => response.json())
      .then(dataMessages => {
        let formattedMessages = dataMessages?.data?.messages
          ?.map(message => {
            return {
              message: message?.message,
              sender: message?.sender,
              senderName:  members?.find(member => member?.userId == message?.sender)?.fullName
            }
          });

        setActiveConversation({
          messages: formattedMessages,
          user,
          conversationId,
          members
        });
      })
      .catch(error => console.error({ error }));

  };

  let updateConversation = (conversationId, message, sender) => {
    let messageElement = {
      sender,
      message
    };
    let conversationChange = activeConversation;
    conversationChange.messages.push(messageElement);
    setActiveConversation(conversationChange);
  }

  let sendMessage = () => {

    const reciever = user;
    const updateMessagesByConversationUrl = 'http://localhost:2030/updateMessagesByConversation';
    const bodyRQ = {
      conversationId: activeConversation?.conversationId,
      sender: user?.id,
      senderName: user?.fullName,
      message,
    };
    const requestOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(bodyRQ)
    };

    fetch(updateMessagesByConversationUrl, requestOptions)
      .then(response => response.json())
      .then(dataMessages => {
        socket.emit('send_message', bodyRQ);
        setMessage('');
      })
      .catch(error => console.error({ error }));
  };

  let typpingTriggerEvent = (userIsTypping) =>{
    socket.emit('someone_is_typing', {
      conversationId: activeConversation.conversationId,
      userId: user.id,
      userIsTypping
    });
  }


  let detectEnterPress = (event) => {
    sendMessage();
  }

  let detectFocusInput = (event) => {
    typpingTriggerEvent(event);
  }

  let selectLocalUser = (event) => {
    setUser(users[event.target.value]);
  }

  return (
    <div className="w-screen flex">
      <div className="w-[25%] h-screen bg-secondary overflow-scroll">
        <div className="flex items-center my-8 mx-14">
          <div>
            <img
              src={tutorialsdev}
              width={75}
              height={75}
              className="border border-primary p-[2px] rounded-full"
            />
          </div>
          <div className="ml-8">
            <h3 className="text-2xl">{user?.fullName}</h3>
            <p className="text-lg font-light">My Account</p>
          </div>
        </div>
        <div>

          <form className="max-w-sm mx-auto">
            <label for="countries" class="block mb-2.5 text-sm font-medium text-heading">Select an option</label>
            <select onChange={selectLocalUser} id="countries" class="block w-full px-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand shadow-xs placeholder:text-body">
              {localUsers.map(({ fullName, id }, index) => <option value={index} >{fullName}</option>)}
            </select>
          </form>

        </div>
        <hr />
        <div className="mx-14 mt-10">
          <div className="text-primary text-lg">Messages</div>
          <div>
            {conversations.length > 0 ? (
              conversations.map(({ conversationId, conversationName, eventInfo, members }) => {
                return (
                  <div className="flex items-center py-8 border-b border-b-gray-300">
                    <div
                      className="cursor-pointer flex items-center"
                      onClick={() => fetchMessages(conversationId, members)}
                    >
                      <div>
                        <img
                          src={Img1}
                          className="w-[60px] h-[60px] rounded-full p-[2px] border border-primary"
                        />
                      </div>
                      <div className="ml-6">
                        <h3 className="text-lg font-semibold">
                          {conversationName}
                        </h3>
                        <p className="text-sm font-light text-gray-600">
                          {eventInfo?.placeName}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center text-lg font-semibold mt-24">
                No Conversations
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="w-[75%] h-screen bg-white flex flex-col items-center">
        <div className="h-screen w-full overflow-scroll shadow-sm">
          <div className="p-14">
            {activeConversation?.messages?.length > 0 ? (
              <>
                {
                  activeConversation.messages.map(({ message, sender, senderName }) => {
                    return (
                      <>
                        <div className=' w-full flex text-left'>
                          <div
                            className={`max-w-full lg:max-w-[40%] rounded-b-xl p-4 mb-6 ${sender === user?.id ? "bg-primary text-white rounded-tl-xl ml-auto" : "bg-secondary rounded-tr-xl"} `}
                          >
                            {user?.fullName != senderName ? (<p className='font-bold italic'>{senderName}</p>) : (<></>)}
                            <p>{message}</p>
                          </div>
                        </div>
                        <div ref={messageRef}></div>
                      </>
                    );
                  })
                }
                <>
                  {someoneIsTypping?.conversationId == activeConversation?.conversationId && someoneIsTypping?.userIsTypping && user?.id != someoneIsTypping.userId ? 
                  (
                  <div className=' w-full flex text-left'>
                    <div class='h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]'></div>
                    <div class='h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]'></div>
                    <div class='h-2 w-2 bg-primary rounded-full animate-bounce'></div>
                  </div>): (<></>)}
                </>
              </>
            ) : (
              <div className="text-center text-lg font-semibold mt-24">
                No Messages or No Conversation Selected
              </div>
            )}
          </div>
        </div>
        {activeConversation?.conversationId?.length > 0 && (
          <div className="p-14 w-full flex items-center">
            <Input
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onPressEnter={(e) => detectEnterPress(e)}
              focussed={(e) => {detectFocusInput(e)}}
              className="w-full"
              inputClassName="p-4 border-0 shadow-md rounded-full bg-light focus:ring-0 focus:border-0 outline-none"
            />
            <div
              className={`ml-4 p-2 cursor-pointer bg-light rounded-full ${!message && "pointer-events-none"}`}
              onClick={() => sendMessage()}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="icon icon-tabler icon-tabler-send"
                width="30"
                height="30"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="#2c3e50"
                fill="none"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <line x1="10" y1="14" x2="21" y2="3" />
                <path d="M21 3l-6.5 18a0.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a0.55 .55 0 0 1 0 -1l18 -6.5" />
              </svg>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default Dashboard;
