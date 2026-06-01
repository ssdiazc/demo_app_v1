import SVGIconSelector from "../svgIconSelector/svgIconSelector";

const ConversationInformationBanner = ({
  activeConversation = {},
  backToMenu = () => {},
}) => {
  return (
    <>
      {!!activeConversation?.conversationName && (
        <div className="w-full grid bg-secondary py-4 grid-cols-4 sticky top-0 ">
          <div className="col-span-3 ">
            <h3 className="text-lg font-semibold">
              {activeConversation?.conversationName}
            </h3>
          </div>

          <div className={`justify-items-end mx-8 lg:hidden`}>
            <div className="col-span w-16">
            <SVGIconSelector
              option="back"
              enabled={!!activeConversation?.conversationName}
              onIconClick={(e) => backToMenu()}
            ></SVGIconSelector>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ConversationInformationBanner;
