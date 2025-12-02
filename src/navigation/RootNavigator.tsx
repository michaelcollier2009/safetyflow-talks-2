import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import HomeScreen from '../screens/HomeScreen';
import UnitsScreen from '../screens/UnitsScreen';
import ProjectDetailScreen from '../screens/ProjectDetailScreen';
import NewMeetingScreen from '../screens/NewMeetingScreen';
import PhotoMarkupScreen from '../screens/PhotoMarkupScreen';
import WeeklySafetyAuditScreen from '../screens/WeeklySafetyAuditScreen';
import SavedAuditsScreen from '../screens/SavedAuditsScreen';
import EmployeesScreen from '../screens/EmployeesScreen';
import EmployeeDetailScreen from '../screens/EmployeeDetailScreen';
import SavedTrainingsScreen from '../screens/SavedTrainingsScreen';
import { TalkLibraryScreen } from '../screens/TalkLibraryScreen';
import TrainingRosterScreen from '../screens/TrainingRosterScreen';
import SafetyInspectionScreen from '../screens/SafetyInspectionScreen';
import NearMissScreen from '../screens/NearMissScreen';
import OrientationScreen from '../screens/OrientationScreen';
import OrientationRosterScreen from '../screens/OrientationRosterScreen';
import SavedOrientationsScreen from '../screens/SavedOrientationsScreen';

export type RootStackParamList = {
  Login: undefined;
  Signup: undefined;
  Home: undefined;
  Units: undefined;

  ProjectDetail: {
    unitId: string;
    unitName?: string;
    unitType?: string;
    jobNumber?: string;
    jobAddress?: string;
    jobContactName?: string;
    jobContactPhone?: string;
    jobZip?: string;
  };

  NewMeeting:
    | {
        unitId?: string;
        unitName?: string;
        unitType?: string;
        jobNumber?: string;
        jobAddress?: string;
        jobContactName?: string;
        jobContactPhone?: string;
        jobZip?: string;
      }
    | undefined;

  WeeklySafetyAudit:
    | {
        unitId?: string;
        unitName?: string;
        unitType?: string;
        jobNumber?: string;
        jobAddress?: string;
        jobContactName?: string;
        jobContactPhone?: string;
        jobZip?: string;
        auditId?: string;
      }
    | undefined;

  PhotoMarkup: {
    unitId?: string;
    auditId?: string;
    categoryId?: string;
    categoryTitle?: string;
    photoUri?: string;
  };

  SavedAudits:
    | {
        unitId?: string;
        unitName?: string;
      }
    | undefined;

  Employees: undefined;

  EmployeeDetail: {
    employeeId: string;
    name: string;
  };

  SavedTrainings:
    | {
        unitId?: string;
        unitName?: string;
      }
    | undefined;

  TalkLibrary: undefined;

  TrainingRoster: {
    meetingKey: string;
    unitId: string;
    meetingDate: string;
    meetingDisplayDate: string;
    primaryTitle: string;
    secondaryTitle?: string | null;
  };

  SafetyInspection:
    | {
        unitId?: string;
        unitName?: string;
        unitType?: string;
        jobNumber?: string;
        jobAddress?: string;
        jobContactName?: string;
        jobContactPhone?: string;
        jobZip?: string;
      }
    | undefined;

  NearMiss: {
    unitId: string;
    unitName?: string;
  };

  Orientation:
    | {
        unitId?: string;
        unitName?: string;
        unitType?: string;
        jobNumber?: string;
        jobAddress?: string;
        jobContactName?: string;
        jobContactPhone?: string;
        jobZip?: string;
        orientationId?: string;
      }
    | undefined;

  OrientationRoster: {
    orientationId: string;
    unitId?: string;
    unitName?: string;
  };

  SavedOrientations:
    | {
        unitId?: string;
        unitName?: string;
      }
    | undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShown: false,
          animation: 'fade',
        }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Units" component={UnitsScreen} />
        <Stack.Screen name="ProjectDetail" component={ProjectDetailScreen} />
        <Stack.Screen name="NewMeeting" component={NewMeetingScreen} />
        <Stack.Screen
          name="WeeklySafetyAudit"
          component={WeeklySafetyAuditScreen}
        />
        <Stack.Screen name="PhotoMarkup" component={PhotoMarkupScreen} />
        <Stack.Screen name="SavedAudits" component={SavedAuditsScreen} />
        <Stack.Screen name="Employees" component={EmployeesScreen} />
        <Stack.Screen name="EmployeeDetail" component={EmployeeDetailScreen} />
        <Stack.Screen name="SavedTrainings" component={SavedTrainingsScreen} />
        <Stack.Screen name="TalkLibrary" component={TalkLibraryScreen} />
        <Stack.Screen name="TrainingRoster" component={TrainingRosterScreen} />
        <Stack.Screen
          name="SafetyInspection"
          component={SafetyInspectionScreen}
        />
        <Stack.Screen name="NearMiss" component={NearMissScreen} />
        <Stack.Screen
          name="Orientation"
          component={OrientationScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="OrientationRoster"
          component={OrientationRosterScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="SavedOrientations"
          component={SavedOrientationsScreen}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
