import React, { MouseEventHandler } from "react";
import Button from "./Button";
import GoogleIcon from "public/auth/google-icon.svg";

interface LoginWithGoogleProps {
  title: string;
  loading: boolean;
  onSubmit: MouseEventHandler<HTMLButtonElement>;
}

const LoginWithGoogle: React.FC<LoginWithGoogleProps> = ({
  title,
  loading,
  onSubmit,
}) => {
  return (
    <Button
      type="button"
      onClick={onSubmit}
      loading={loading}
      variant="outlined"
      RightIcon={GoogleIcon}
    >
      {title}
    </Button>
  );
};
export default LoginWithGoogle;
