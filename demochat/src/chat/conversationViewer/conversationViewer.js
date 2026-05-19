const ConversationViewer = (
    {
        activeConversation = [],
        someoneIsTypping = {},
        user = {},
        messageRef = ''
    }
) => {
  return (
    <div className="h-screen w-full overflow-scroll overflow-x-hidden shadow-sm">
      <div className="p-14">
        {activeConversation?.messages?.length > 0 ? (
          <>
            {activeConversation.messages.map(
              ({ message, sender, senderName }) => {
                return (
                  <>
                    <div className=" w-full flex text-left">
                      <div
                        className={`max-w-full lg:max-w-[40%] rounded-b-xl p-4 mb-6 ${sender === user?.id ? "bg-primary text-white rounded-tl-xl ml-auto" : "bg-secondary rounded-tr-xl"} `}
                      >
                        {user?.fullName != senderName ? (
                          <p className="font-bold italic">{senderName}</p>
                        ) : (
                          <></>
                        )}
                        <p>{message}</p>
                      </div>
                    </div>
                    <div ref={messageRef}></div>
                  </>
                );
              },
            )}
            <>
              {someoneIsTypping?.conversationId ==
                activeConversation?.conversationId &&
              someoneIsTypping?.userIsTypping &&
              user?.id != someoneIsTypping.userId ? (
                <div className=" w-full flex text-left">
                  <div class="h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div class="h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div class="h-2 w-2 bg-primary rounded-full animate-bounce"></div>
                </div>
              ) : (
                <></>
              )}
            </>
          </>
        ) : (
          <div className="text-center text-lg font-semibold mt-24">
            No Messages or No Conversation Selected
          </div>
        )}
      </div>
    </div>
  );
};

export default ConversationViewer;
