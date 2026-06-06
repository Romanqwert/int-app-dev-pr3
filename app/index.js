import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useUser } from '../context/UserContext';
import { View } from 'react-native';

export default function Index() {
  const { isFirstTime, isLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      if (isFirstTime) {
        router.replace('/onboarding');
      } else {
        router.replace('/(tabs)');
      }
    }
  }, [isLoading, isFirstTime]);

  return <View style={{ flex: 1, backgroundColor: '#0C1B33' }} />;
}
