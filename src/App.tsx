import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';
import { TemaAtlas } from '@/atlas/TemaAtlas';

export function App() {
  useDeviceCapabilities();
  return <TemaAtlas />;
}

export default App;
