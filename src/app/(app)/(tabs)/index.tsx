import { useEffect } from "react";
import { Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { getSession } from "@/services/supabase/auth";

export default function Home() {
  useEffect(() => {
    async function getData() {
      await getSession().then(console.log);
    }

    getData();
  }, []);

  return (
    <View className="flex-1 justify-center items-center">
      <Text>FoodScan AI</Text>

      <Button>
        <Text className="text-white">Click Me!</Text>
      </Button>
    </View>
  );
}
