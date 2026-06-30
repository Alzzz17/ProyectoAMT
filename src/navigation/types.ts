export type AuthStackParamList = {
  Login: undefined;
};

export type HomeStackParamList = {
  Home: undefined;
  CreateTask: undefined;
  EditTask: { taskId: string };
};

export type MainTabParamList = {
  Inicio: undefined;
  Perfil: undefined;
};
