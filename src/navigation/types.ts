import { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  Signup: undefined;
  ForgotPassword: undefined;
};

export type MainTabParamList = {
  HomeTab: undefined;
  DocumentsTab: undefined;
  ChatTab: undefined;
  BillsTab: undefined;
  ProfileTab: undefined;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
  
  // Nested Stacks
  DocumentDetail: { id: string };
  BillDetail: { id: string };
  ChatDetail: { id: string };
  Search: undefined;
  Notifications: undefined;
  Settings: undefined;
  Upload: undefined;
  ScanBill: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
