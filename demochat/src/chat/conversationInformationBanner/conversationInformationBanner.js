import SVGIconSelector from "../svgIconSelector/svgIconSelector";

const ConversationInformationBanner = ({
  activeConversation = {},
  backToMenu = () => {},
}) => {
  return (
    <>
      {!!activeConversation?.conversationName && (
        <div className="w-full grid bg-secondary py-4 grid-cols-4">
          <div className="col-span-3 ">
            <h3 className="text-lg font-semibold">
              {activeConversation?.conversationName}
            </h3>
          </div>

          <div className="">
            <SVGIconSelector
              option="back"
              enabled={!!activeConversation?.conversationName}
              onIconClick={(e) => backToMenu()}
            ></SVGIconSelector>
          </div>
        </div>
      )}
    </>
  );
};

export default ConversationInformationBanner;
