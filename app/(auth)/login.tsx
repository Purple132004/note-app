import { SignInForm } from '@/components/sign-in-form';
import { ScrollView, View } from 'react-native';

export default function LoginScreen() {
  return (
    <View className='sm:flex-1 items-center justify-center p-4 py-8 sm:py-4 sm:px-6 mt-safe'>
      <View className="w-full max-w-sm">
        <SignInForm />
      </View>
    </View>
  );
}
