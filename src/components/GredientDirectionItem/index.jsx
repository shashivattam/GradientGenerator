import { ListItem, DirectionButton } from "./StyledComponent";

const GradientDirectionItem = (props) => {
  const { gradientDirectionDetails, isActive, clickGradientDirectionItem } =
    props;
  const { displayText, value } = gradientDirectionDetails;
  const onClickGradientDirectionItem = () => {
    clickGradientDirectionItem(value);
  };

  return (
    <ListItem>
      <DirectionButton
        isActive={isActive}
        type="button"
        onClick={onClickGradientDirectionItem}
      >
        {displayText}
      </DirectionButton>
    </ListItem>
  );
};

export default GradientDirectionItem;
