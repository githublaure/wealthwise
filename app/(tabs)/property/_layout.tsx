import { Stack } from 'expo-router';
import { Colors } from '@/constants/Colors';

export default function PropertyLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: Colors.softCream },
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen
        name="budget-planner"
        options={{
          headerShown: true,
          headerTitle: 'Budget Planner',
          headerStyle: { backgroundColor: Colors.softCream },
          headerTintColor: Colors.charcoal,
        }}
      />
      <Stack.Screen
        name="roi-calculator"
        options={{
          headerShown: true,
          headerTitle: 'ROI Calculator',
          headerStyle: { backgroundColor: Colors.softCream },
          headerTintColor: Colors.charcoal,
        }}
      />
      <Stack.Screen
        name="quote-comparison"
        options={{
          headerShown: true,
          headerTitle: 'Quote Comparison',
          headerStyle: { backgroundColor: Colors.softCream },
          headerTintColor: Colors.charcoal,
        }}
      />
      <Stack.Screen
        name="diy-guide"
        options={{
          headerShown: true,
          headerTitle: 'DIY Renovation Guide',
          headerStyle: { backgroundColor: Colors.softCream },
          headerTintColor: Colors.charcoal,
        }}
      />
      <Stack.Screen
        name="ai-consultant"
        options={{
          headerShown: true,
          headerTitle: 'AI Consultant',
          headerStyle: { backgroundColor: Colors.softCream },
          headerTintColor: Colors.charcoal,
        }}
      />
    </Stack>
  );
}
