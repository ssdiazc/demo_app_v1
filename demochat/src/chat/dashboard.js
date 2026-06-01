import "./dashboard.css";
import { useEffect, useRef, useState } from "react";
import Img1 from "../assets/img1.jpg";
import tutorialsdev from "../assets/tutorialsdev.png";
import Input from "./input/input";
import { io } from "socket.io-client";
import ConversationList from "./conversationList/conversationList";
import ProfileSection from "./profileSection/profileSection";
import CustomSelect from "./customSelect/customSelect";
import ConversationViewer from "./conversationViewer/conversationViewer";
import SVGIconSelector from "./svgIconSelector/svgIconSelector";
import ConversationInformationBanner from "./conversationInformationBanner/conversationInformationBanner";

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
  const activeConversationRef = useRef(null);
  const [message, setMessage] = useState("");
  const messageRef = useRef(null);
  const [users] = useState(localUsers);
  const [socket, setSocket] = useState(null);
  const [someoneIsTypping, setSomeoneIsTypping] = useState({});


  useEffect(() => {
    setSocket(io("http://localhost:2030"));
  }, []);

  useEffect(() => {
    socket?.on("broadcast_message", (data) => {
      const previusActiveConversation = activeConversationRef.current;
      if(previusActiveConversation?.conversationId === data?.conversationId) {
        setActiveConversation((prev) => ({
          ...prev,
          messages: [
            ...prev?.messages,
            {
              sender: data.sender,
              senderName: data.senderName,
              message: data.message,
            },
          ],
        }));
      }

    });

    socket?.on("broadcast_someone_is_typing", (data) => {
      setSomeoneIsTypping({
        conversationId: data?.conversationId,
        userIsTypping: data?.userIsTypping,
        userId: data?.userId,
      });
    });
  }, [socket]);

  useEffect(() => {
    setActiveConversation([]);
    const conversationsUrl = "http://localhost:2030/getMockConversations";
    const params = new URLSearchParams({ requester: user.id }).toString();
    fetch(`${conversationsUrl}?${params}`)
      .then((response) => response.json())
      .then((dataConversations) =>
        setConversations(dataConversations?.data || []),
      )
      .catch((error) => console.error({ error }));
  }, [user]);

  useEffect(() => {
    activeConversationRef.current = activeConversation;
    messageRef?.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeConversation?.messages]);

  let fetchMessages = async (imputData) => {
    const {conversationId, members, sender} = imputData;
    const conversationsUrl = "http://localhost:2030/getMockMessages";
    const params = new URLSearchParams({
      conversationId: conversationId,
    }).toString();
    fetch(`${conversationsUrl}?${params}`)
      .then((response) => response.json())
      .then((dataMessages) => {
        let formattedMessages = dataMessages?.data?.messages?.map((message) => {
          return {
            message: message?.message,
            sender: message?.sender,
            senderName: members?.find(
              (member) => member?.userId == message?.sender,
            )?.fullName,
          };
        }) || [];

        setActiveConversation({
          messages: formattedMessages,
          user: sender,
          conversationId,
          members,
          conversationName: conversations?.find(
            (conversation) => conversation?.conversationId == conversationId,
          )?.conversationName,
        });
      })
      .catch((error) => console.error({ error }));
  };

  let sendMessage = () => {
    const reciever = user;
    const updateMessagesByConversationUrl =
      "http://localhost:2030/updateMessagesByConversation";
    const bodyRQUpdateConversation = {
      conversationId: activeConversation?.conversationId,
      sender: user?.id,
      senderName: user?.fullName,
      message,
    };
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(bodyRQUpdateConversation),
    };

    fetch(updateMessagesByConversationUrl, requestOptions)
      .then((response) => response.json())
      .then((dataMessages) => {
        socket.emit("send_message", bodyRQUpdateConversation);
        setMessage("");
      })
      .catch((error) => console.error({ error }));
  };

  let typpingTriggerEvent = (userIsTypping) => {
    socket.emit("someone_is_typing", {
      conversationId: activeConversation.conversationId,
      userId: user.id,
      userIsTypping,
    });
  };

  let detectEnterPress = (event) => {
    if(message?.length > 0) {
      sendMessage();
    }
  };

  let detectFocusInput = (event) => {
    typpingTriggerEvent(event);
  };

  let selectLocalUser = (event) => {
    setUser(users[event.target.value]);
  };

  let testFunction = (event) => {
    console.log(event);
  } 

  return (
    <div className="w-screen flex">
      <div className={`lg:block ${!!activeConversation?.conversationId ? 'hidden ' : 'w-full'} lg:w-[30%] h-screen bg-secondary overflow-scroll overflow-x-hidden `}>
        
        <ProfileSection
          userName = {user?.fullName}
          userStatus="Mi estado actual"
          profilePicture={tutorialsdev}>
        </ProfileSection>

        <CustomSelect
          label="Seleccione un usuario"
          optionsList={localUsers?.map(user => user.fullName)}
          onOptionSelected={(e) => selectLocalUser(e)}>
        </CustomSelect>

        <hr />

        <ConversationList 
          conversationsData = {conversations}
          activeConversationId = {activeConversation?.conversationId}
          onClickConversation={(e) => fetchMessages({...e, sender:user})}>
        </ConversationList>

      </div>
      <div className={`lg:flex lg:w-[75%] h-screen bg-white flex-col items-center ${!!
        activeConversation?.conversationId ? 
        'w-full opacity 0.5s ease, visibility 0.5s ease' : 'hidden'}`}>

          <ConversationInformationBanner
            activeConversation={activeConversation}
            backToMenu = {(e) => setActiveConversation({})}
          ></ConversationInformationBanner>

        <ConversationViewer
          activeConversation={activeConversation}
          messageRef={messageRef}
          user={user}
          someoneIsTypping={someoneIsTypping}>
        </ConversationViewer>

        {activeConversation?.conversationId?.length > 0 && (
          <div className="p-14 w-full flex items-center">
            <Input
              name="input-message"
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onPressEnter={(e) => detectEnterPress(e)}
              focussed={(e) => {
                detectFocusInput(e)
              }}
              className="w-full"
              inputClassName="p-4 border-0 shadow-md rounded-full bg-light focus:ring-0 focus:border-0 outline-none"
            />
                <SVGIconSelector
                option="sendMessage"
                enabled = {!!message && message?.length > 0 }
                onIconClick = {(e) => sendMessage()}
                  >
                </SVGIconSelector>
          </div>
        )}
      </div>
    </div>
  );
};
export default Dashboard;
