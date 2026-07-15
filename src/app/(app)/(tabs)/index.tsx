import { useEffect } from "react";
import { Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";
import { getSession } from "@/services/supabase/auth";

export default function Home() {
  useEffect(() => {
    async function getData() {
      await getSession().then(console.log);
    }

    getData();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <View className="flex-1 justify-center items-center">
      <Text>FoodScan AI</Text>

      <Button onPress={handleSignOut}>
        <Text className="text-white">Sign Out</Text>
      </Button>
    </View>
  );
}
