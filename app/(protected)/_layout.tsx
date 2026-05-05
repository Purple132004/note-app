import { UserMenu } from '@/components/user-menu';
import { Stack } from 'expo-router';
import { BrainCircuit } from 'lucide-react-native';
import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { useUniwind } from 'uniwind';
import { Icon } from '@/components/ui/icon';

export default function ProtectedLayout() {
  const { theme } = useUniwind();
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Stack
        screenOptions={{
          header: () => (
            <View className="flex-row items-center justify-between px-6">
              <Icon as={BrainCircuit} size={26}/>
              <View className="flex-row items-center gap-2">
                <ThemeToggle />
                <UserMenu />
              </View>
            </View>
          ),
        }}
      />
    </SafeAreaView>
  );
}

