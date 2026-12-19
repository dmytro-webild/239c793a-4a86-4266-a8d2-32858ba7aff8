import ButtonExpand, { type ButtonExpandProps } from "@/components/buttons/ButtonExpand";

export interface ButtonProps extends ButtonExpandProps {
  animate?: boolean;
  animationDelay?: number;
}

export function Button(props: ButtonProps) {
  const { animate, animationDelay, ...rest } = props;
  void animate;
  void animationDelay;
  return <ButtonExpand {...rest} />;
}

export default Button;
