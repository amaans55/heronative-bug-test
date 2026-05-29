import { Button } from "heroui-native";
import { Text, View } from "react-native";

export default function Index() {
    return (
        <View className="flex-1 justify-center items-center">
            {/* Uniwind styles works properly */}
            <Text className="text-green-500 ">Hello Hero</Text>
            {/* Check this component the styles are not applied */}
            <Button variant="primary">Hello</Button>
        </View>
    );
}
