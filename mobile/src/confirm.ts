import { Alert } from 'react-native';
import { TEXT } from './text/confirm';
export const confirm = (title: string, detail: string, action: string, run: () => void) => Alert.alert(title, detail, [{ text: TEXT.goBack, style: 'cancel' }, { text: action, style: 'destructive', onPress: run }]);
