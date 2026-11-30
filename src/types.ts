interface PropsWithPlaceholder {
  placeholder: string;
}

interface User {
  id: string
}

interface UserData extends User{
  access_token: string,
  refresh_token: string
}

type AuthRoute = 'signIn' | 'signUp';

export type { PropsWithPlaceholder, AuthRoute, UserData };
