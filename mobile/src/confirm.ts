import { Alert } from 'react-native';
export const confirm = (title: string, detail: string, action: string, run: () => void) => Alert.alert(title, detail, [{ text: 'Go back', style: 'cancel' }, { text: action, style: 'destructive', onPress: run }]);
