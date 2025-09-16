import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { Urls } from '../constants/Urls';

export default function Home() {
	return (
		<SafeAreaView style={styles.container} edges={['top']}>
			<WebView
				source={{ uri: Urls.pacs }}
				javaScriptEnabled
				domStorageEnabled
				originWhitelist={['*']}
				mixedContentMode="always"
				startInLoadingState
			/>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: 'white',
	},
});