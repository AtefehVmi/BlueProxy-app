import React, { MouseEventHandler } from "react";
import Button from "./Button";
import GoogleIcon from "public/auth/google-icon.svg";

interface LoginWithGoogleProps {
  title: string;
  onSubmit: MouseEventHandler<HTMLButtonElement>;
}

const LoginWithGoogle: React.FC<LoginWithGoogleProps> = ({
  title,
  onSubmit,
}) => {
  return (
    <Button onClick={onSubmit} variant="outlined" RightIcon={GoogleIcon}>
      {title}
    </Button>
  );
};
export default LoginWithGoogle;
