import FreeFallAnimation from '../components/FreeFallAnimation';
import { ShareSim } from '../components/ShareSim';

export const FreeFallPage = () => (
  <>
    <FreeFallAnimation titleAs="h1" />
    <ShareSim slug="free-fall" path="/free-fall" title="Free Fall with Air Resistance" />
  </>
);

export default FreeFallPage;
