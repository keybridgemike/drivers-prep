// Maps topic + lesson to visual components to display at the top of each lesson

import { ShapeGallery, ColorGallery, SpeedLimitGallery, DangerSignGallery } from './SignGallery';
import { SignalShowcase, CyclingDemo, FlashingRedLight, FlashingYellowLight, ArrowSignal, DarkSignal } from './TrafficSignals';
import { LaneMarkingDiagram } from './LaneMarkings';
import { RoundaboutDiagram } from './RoundaboutDiagram';

// Full animations
import SignShapesAnim from '../animations/SignShapesAnim';
import TrafficLightsAnim from '../animations/TrafficLightsAnim';
import ParkingAnim from '../animations/ParkingAnim';
import SpeedLimitsAnim from '../animations/SpeedLimitsAnim';

// Key: `${topicId}:${lessonIndex}` → array of React elements
export function getVisualsForLesson(topicId, lessonIndex) {
  const key = `${topicId}:${lessonIndex}`;

  const visuals = {
    // Road Signs
    'signs:0': [<SignShapesAnim key="anim-shapes" />, <ShapeGallery key="shapes" />],
    'signs:1': [<ColorGallery key="colors" />, <DangerSignGallery key="danger" />],

    // Traffic Signals — full animation covers both lessons
    'signals:0': [
      <TrafficLightsAnim key="anim-signals" />,
      <SignalShowcase key="showcase" />,
      <CyclingDemo key="cycle" />,
      <div key="arrows" className="signal-showcase" style={{ padding: 20, background: 'rgba(0,0,0,0.3)', borderRadius: 16, margin: '16px 0', display: 'flex', gap: 24, justifyContent: 'center', flexWrap: 'wrap' }}>
        <ArrowSignal color="green" direction="left" size={100} />
        <ArrowSignal color="yellow" direction="left" size={100} />
        <ArrowSignal color="red" direction="left" size={100} />
      </div>,
    ],
    'signals:1': [
      <div key="flashers" style={{ display: 'flex', gap: 32, justifyContent: 'center', flexWrap: 'wrap', padding: 20, background: 'rgba(0,0,0,0.3)', borderRadius: 16, margin: '16px 0' }}>
        <FlashingRedLight size={120} key="fr" />
        <FlashingYellowLight size={120} key="fy" />
        <DarkSignal size={120} key="dark" />
      </div>,
    ],

    // Right of Way
    'right-of-way:1': [<RoundaboutDiagram key="roundabout" />],

    // Speed & Safe Driving
    'speed-limits:0': [<SpeedLimitsAnim key="anim-speed" />, <SpeedLimitGallery key="speeds" />],

    // Parking Rules — full animation replaces old interactive scenes
    'parking:0': [<ParkingAnim key="anim-parking" />],

    // Lanes
    'lanes:0': [<LaneMarkingDiagram key="lanes" />],
  };

  return visuals[key] || [];
}
