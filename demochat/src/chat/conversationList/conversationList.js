import React from 'react';
import Img1 from '../../assets/img1.jpg';

const ConversationList = (
   {
    conversationsData = [],
    activeConversationId = '',
    onClickConversation = () =>{}
   }
) => {
  return (
    <div className="p-6">
      <div className="text-primary text-lg">Messages</div>
      <div>
        {conversationsData.length > 0 ? (
          conversationsData.map(
            ({ conversationId, conversationName, eventInfo, members }) => {
              return (
                <div
                  className={`my-2 cursor-pointer flex items-center py-4 border-b border-b-gray-300 rounded-lg ${conversationId == activeConversationId ? "bg-primary bg-opacity-20" : ""} hover:bg-primary hover:bg-opacity-20`}
                  onClick={() => onClickConversation({conversationId, members})}
                >
                  <div className="flex items-center">
                    <div className="ml-6">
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
            },
          )
        ) : (
          <div className="text-center text-lg font-semibold mt-24">
            No Conversations
          </div>
        )}
      </div>
    </div>
  );
};

export default ConversationList;
