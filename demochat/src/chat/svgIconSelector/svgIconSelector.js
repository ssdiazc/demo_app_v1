const SVGIconSelector = ({
  option = "default",
  width = "30",
  height = "30",
  strokeWidth = "1.5",
  stroke = "currentColor",
  fill = "none",
  enabled = false,
  onIconClick = () => {},
}) => {
  let validateClickEnabled = () => {
    if (enabled) onIconClick();
  };

  return (
    <div
      className={`ml-4 p-2 cursor-pointer bg-light rounded-full ${!enabled && "pointer-events-none"}`}
      onClick={validateClickEnabled}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill={fill}
        viewBox="0 0 24 24"
        strokeWidth={strokeWidth}
        width={width}
        height={height}
        stroke={stroke}
        className=""
      >
        {(option === "default" || option?.length === 0) && (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"
          />
        )}

        {option === "sendMessage" && (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"
          />
        )}

        {option === "back" && (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 19.5 8.25 12l7.5-7.5"
          />
        )}
      </svg>
    </div>
  );
};

export default SVGIconSelector;
