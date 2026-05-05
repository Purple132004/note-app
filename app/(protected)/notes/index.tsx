import { Icon } from "@/components/ui/icon";
import { Separator } from "@/components/ui/separator";
import { Text } from "@/components/ui/text";
import { Link } from "expo-router";
import { ChevronRight } from "lucide-react-native";
import { format } from "date-fns";
import { View  } from "react-native";
import { FlatList } from "react-native";

const notes = [
{
  "id": "43aefb48-df4d-4fa8-a4f1-a89f35c95ac3",
  "title": "Note 1",
  "created_at": "2026-03-16 14:18:01"
},
{
  "id": "43aefb48-df4d-4fa8-a4f1-a89f35c95ac3",
  "title": "Note 1",
  "created_at": "2026-03-16 14:18:01"
},
{
  "id": "43aefb48-df4d-4fa8-a4f1-a89f35c95ac3",
  "title": "Note 1",
  "created_at": "2026-03-16 14:18:01"
},




]

export default function NotesIndex() {
  return (
    <View className="p-6">
      <FlatList
        ListHeaderComponent={() => (
          <Text variant="h2" className="border-0 mb-4">
            All notes
          </Text>
        )}
        ItemSeparatorComponent={() => (
          <Separator className="my-4" />
        )}
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Link
            href={{
              pathname: '/(protected)/notes/[noteld]',
              params: { noteld: item.id },
            }}
          >
            <View className="w-full flex-row items-center justify-between gap-4">
              <Text variant="large" numberOfLines={2}>
                {item.title}
              </Text>

              <Text variant="muted">
                {item.created_at
                  ? format(new Date(item.created_at), "dd/MM/yyyy")
                  : ""}
              </Text>
            </View>
            <Icon as={ChevronRight} />
          </Link>
        )}
      />
    </View>
  );
}