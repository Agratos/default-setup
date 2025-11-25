export interface LoginRequestPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  user: {
    user_id: number;
    email: string;
    name: string;
  };
}

export interface PostLoginProps {
  onErrorAction: (errorMessage: string) => void;
  onSuccessAction: (data: LoginResponse) => void;
}
