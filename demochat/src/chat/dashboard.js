import { useEffect, useRef, useState } from "react";
import Img1 from "../assets/img1.jpg";
import tutorialsdev from "../assets/tutorialsdev.png";
import Input from "../chat/input";

const Dashboard = () => {
  const userDefault = {
    fullName: "Sasa",
    email: "samuel.santiago95@gmail.com",
    id: "user-101",
  };

  const testUsers = [
    {
      fullName: "Sasa",
      email: "samuel.santiago95@gmail.com",
      id: "user-101",
    },
    {
      fullName: "Charlie",
      email: "Charlie5@gmail.com",
      id: "user-202",
    },
    {
      fullName: "Juan",
      email: "Juan@gmail.com",
      id: "user-303",
    },
  ];

  const defaultConversations = [
    {
      conversationId: "conv-001",
      user: userDefault,
    },
    {
      conversationId: "conv-002",
      user: testUsers[1],
    },
    {
      conversationId: "conv-003",
      user: testUsers[2],
    },
  ];

  const defaultMessagesOld = [
    {
      conversationId: "conv-001",
      recieverId: "user-101",
      messages: [
        {
          category: "greeting",
          sender: "user-101",
          message: "Hola equipo, ¿cómo van?",
        },
        {
          category: "greeting",
          sender: "user-202",
          message: "Todo bien, ya revisé el avance del proyecto.",
        },
        {
          category: "greeting",
          sender: "user-303",
          message: "Yo también, faltan algunos ajustes en el backend.",
        },
        {
          category: "greeting",
          sender: "user-101",
          message: "Perfecto, revisemos eso hoy.",
        },
      ],
    },
    {
      conversationId: "conv-002",
      recieverId: "user-202",
      messages: [
        {
          category: "support",
          sender: "user-202",
          message: "¿Alguien sabe por qué falla la autenticación?",
        },
        {
          category: "greeting",
          sender: "user-101",
          message: "Puede ser un problema con el token expirado.",
        },
        {
          sender: "user-303",
          message: "Confirmo, el servicio de sesiones estaba caído.",
        },
        {
          sender: "user-202",
          message: "Listo, ya volvió a funcionar.",
        },
      ],
    },
    {
      conversationId: "conv-003",
      recieverId: "user-303",
      messages: [
        {
          category: "planning",
          sender: "user-303",
          message: "¿Cuándo hacemos el despliegue a producción?",
        },
        {
          sender: "user-101",
          message: "Podría ser mañana en la noche.",
        },
        {
          sender: "user-202",
          message: "Me parece bien, así validamos antes en staging.",
        },
        {
          sender: "user-303",
          message: "Perfecto, entonces preparo el checklist.",
        },
      ],
    },
  ];

  const defaultMessages = [
  {
    "conversationId": "conv-001",
    "recieverId": "user-101",
    "category": "greeting",
    "messages": [
      {
        "sender": "user-101",
        "message": "Hola equipo, ¿cómo van?"
      },
      {
        "sender": "user-202",
        "message": "Todo bien, ya revisé el avance del proyecto."
      },
      {
        "sender": "user-303",
        "message": "Yo también, faltan algunos ajustes en el backend."
      },
      {
        "sender": "user-101",
        "message": "Perfecto, revisemos eso hoy."
      },
      {
        "sender": "user-202",
        "message": "¿Ya vieron los cambios en el repositorio?"
      },
      {
        "sender": "user-303",
        "message": "Sí, hice pull esta mañana."
      },
      {
        "sender": "user-101",
        "message": "Excelente, entonces avancemos con las pruebas."
      },
      {
        "sender": "user-202",
        "message": "Voy a validar el flujo de login."
      },
      {
        "sender": "user-303",
        "message": "Yo revisaré las notificaciones."
      },
      {
        "sender": "user-101",
        "message": "Perfecto, nos reunimos más tarde para revisar resultados."
      }
    ]
  },
  {
    "conversationId": "conv-002",
    "recieverId": "user-202",
    "category": "support",
    "messages": [
      {
        "sender": "user-202",
        "message": "¿Alguien sabe por qué falla la autenticación?"
      },
      {
        "sender": "user-101",
        "message": "Puede ser un problema con el token expirado."
      },
      {
        "sender": "user-303",
        "message": "Confirmo, el servicio de sesiones estaba caído."
      },
      {
        "sender": "user-202",
        "message": "Listo, ya volvió a funcionar."
      },
      {
        "sender": "user-101",
        "message": "¿Reiniciaron el contenedor?"
      },
      {
        "sender": "user-303",
        "message": "Sí, también limpié la caché."
      },
      {
        "sender": "user-202",
        "message": "Ahora el login responde más rápido."
      },
      {
        "sender": "user-101",
        "message": "Voy a monitorear los logs un rato."
      },
      {
        "sender": "user-303",
        "message": "Avísenme si vuelve a aparecer el error."
      },
      {
        "sender": "user-202",
        "message": "Gracias equipo, quedó solucionado."
      }
    ]
  },
  {
    "conversationId": "conv-003",
    "recieverId": "user-303",
    "category": "planning",
    "messages": [
      {
        "sender": "user-303",
        "message": "¿Cuándo hacemos el despliegue a producción?"
      },
      {
        "sender": "user-101",
        "message": "Podría ser mañana en la noche."
      },
      {
        "sender": "user-202",
        "message": "Me parece bien, así validamos antes en staging."
      },
      {
        "sender": "user-303",
        "message": "Perfecto, entonces preparo el checklist."
      },
      {
        "sender": "user-101",
        "message": "No olvides incluir la validación de backups."
      },
      {
        "sender": "user-202",
        "message": "También deberíamos revisar las variables de entorno."
      },
      {
        "sender": "user-303",
        "message": "Anotado, lo agrego al documento."
      },
      {
        "sender": "user-101",
        "message": "¿Quién estará monitoreando después del deploy?"
      },
      {
        "sender": "user-202",
        "message": "Yo puedo revisar métricas y errores."
      },
      {
        "sender": "user-303",
        "message": "Excelente, entonces seguimos con ese plan."
      }
    ]
  }
];
  

  const [user, setUser] = useState(userDefault);
  const [conversations, setConversations] = useState(defaultConversations);
  const [messages, setMessages] = useState({});
  const [message, setMessage] = useState("");
  const [users, setUsers] = useState([]);
  const messageRef = useRef(null);

  useEffect(() => {
    messageRef?.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages?.messages]);

  let fetchMessages = (conversationId, reciever) => {
    console.log("hace fetch");
    let filterMessages = defaultMessages.find(
      (messageList) =>
        messageList?.conversationId == conversationId &&
        messageList?.recieverId == reciever?.id,
    );
    console.log({ filterMessages, conversationId, reciever });
    setMessages({
      messages: filterMessages?.messages,
      reciever,
      conversationId,
    });
  };

  console.log({ conversations });

  let sendMessage = () => {};

  let dataInfo = () => {
    console.log({ user, messages });
  };

  let dataFtch = () => {
    fetchMessages(defaultConversations[0].conversationId, user);
  };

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
        <hr />
        <div className="mx-14 mt-10">
          <div className="text-primary text-lg">Messages</div>
          <div>
            {conversations.length > 0 ? (
              conversations.map(({ conversationId, user }) => {
                return (
                  <div className="flex items-center py-8 border-b border-b-gray-300">
                    <div
                      className="cursor-pointer flex items-center"
                      onClick={() => fetchMessages(conversationId, user)}
                    >
                      <div>
                        <img
                          src={Img1}
                          className="w-[60px] h-[60px] rounded-full p-[2px] border border-primary"
                        />
                      </div>
                      <div className="ml-6">
                        <h3 className="text-lg font-semibold">
                          {user?.fullName}
                        </h3>
                        <p className="text-sm font-light text-gray-600">
                          {user?.email}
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
        {messages?.receiver?.fullName && (
          <div className="w-[75%] bg-secondary h-[80px] my-14 rounded-full flex items-center px-14 py-2">
            <div className="cursor-pointer">
              <img src={Img1} width={60} height={60} className="rounded-full" />
            </div>
            <div className="ml-6 mr-auto">
              <h3 className="text-lg">{messages?.receiver?.fullName}</h3>
              <p className="text-sm font-light text-gray-600">
                {messages?.receiver?.email}
              </p>
            </div>
            <div className="cursor-pointer">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="icon icon-tabler icon-tabler-phone-outgoing"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="black"
                fill="none"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2" />
                <line x1="15" y1="9" x2="20" y2="4" />
                <polyline points="16 4 20 4 20 8" />
              </svg>
            </div>
          </div>
        )}
        <div className="h-screen w-full overflow-scroll shadow-sm">
          <div className="p-14">
            {messages?.messages?.length > 0 ? (
              messages.messages.map(({ message, user: { id } = {} }) => {
                return (
                  <>
                    <div
                      className={`max-w-[40%] rounded-b-xl p-4 mb-6 ${id === user?.id ? "bg-primary text-white rounded-tl-xl ml-auto" : "bg-secondary rounded-tr-xl"} `}
                    >
                      {message}
                    </div>
                    <div ref={messageRef}></div>
                  </>
                );
              })
            ) : (
              <div className="text-center text-lg font-semibold mt-24">
                No Messages or No Conversation Selected
              </div>
            )}
          </div>
        </div>
        {messages?.receiver?.fullName && (
          <div className="p-14 w-full flex items-center">
            <Input
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-[75%]"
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
            <div
              className={`ml-4 p-2 cursor-pointer bg-light rounded-full ${!message && "pointer-events-none"}`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="icon icon-tabler icon-tabler-circle-plus"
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
                <circle cx="12" cy="12" r="9" />
                <line x1="9" y1="12" x2="15" y2="12" />
                <line x1="12" y1="9" x2="12" y2="15" />
              </svg>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default Dashboard;
