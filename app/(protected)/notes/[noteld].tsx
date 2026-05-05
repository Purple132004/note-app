import { Text } from "@/components/ui/text";
import { useLocalSearchParams } from "expo-router";
import { View } from "lucide-react-native";

export default function NoteDetail() {
    const { noteId } = useLocalSearchParams();
    return (
        <View>
            <Text variant="h3"> {noteId} </Text>
        </View>
    )
}