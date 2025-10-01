
import { ButtonContainer } from './stylesButton';

const Button = ({ label, onClick, color, fontColor, style }) => {
  return (
    <ButtonContainer onClick={onClick} type="button" color={color} fontColor={fontColor} style={style}>
      {label}
    </ButtonContainer>
  );
}

export default Button;