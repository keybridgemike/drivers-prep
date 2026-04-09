import {
  StopSign, YieldSign, WarningSign, CurveSign, SpeedLimitSign,
  SchoolZoneSign, RailroadSign, CrossbuckSign, DoNotEnterSign,
  WrongWaySign, OneWaySign, ConstructionSign, GuideSign,
  ServiceSign, RecreationSign, NoUTurnSign, PedestrianSign, MergeSign,
} from './RoadSigns';
import './SignGallery.css';

export function ShapeGallery() {
  return (
    <div className="sign-gallery">
      <div className="sign-card">
        <StopSign size={90} />
        <div className="sign-info">
          <strong>Octagon</strong>
          <span>STOP</span>
        </div>
      </div>
      <div className="sign-card">
        <YieldSign size={90} />
        <div className="sign-info">
          <strong>Triangle</strong>
          <span>YIELD</span>
        </div>
      </div>
      <div className="sign-card">
        <WarningSign size={90} />
        <div className="sign-info">
          <strong>Diamond</strong>
          <span>WARNING</span>
        </div>
      </div>
      <div className="sign-card">
        <SpeedLimitSign speed={35} size={90} />
        <div className="sign-info">
          <strong>Rectangle</strong>
          <span>REGULATORY</span>
        </div>
      </div>
      <div className="sign-card">
        <SchoolZoneSign size={90} />
        <div className="sign-info">
          <strong>Pentagon</strong>
          <span>SCHOOL</span>
        </div>
      </div>
      <div className="sign-card">
        <RailroadSign size={90} />
        <div className="sign-info">
          <strong>Round</strong>
          <span>RR AHEAD</span>
        </div>
      </div>
      <div className="sign-card">
        <CrossbuckSign size={90} />
        <div className="sign-info">
          <strong>Crossbuck</strong>
          <span>AT RR CROSSING</span>
        </div>
      </div>
    </div>
  );
}

export function ColorGallery() {
  return (
    <div className="sign-gallery">
      <div className="sign-card">
        <StopSign size={70} />
        <div className="sign-info">
          <strong style={{ color: '#ff4444' }}>Red</strong>
          <span>Stop / Prohibit</span>
        </div>
      </div>
      <div className="sign-card">
        <CurveSign size={70} />
        <div className="sign-info">
          <strong style={{ color: '#ffcc00' }}>Yellow</strong>
          <span>Warning</span>
        </div>
      </div>
      <div className="sign-card">
        <ConstructionSign size={70} />
        <div className="sign-info">
          <strong style={{ color: '#ff8c00' }}>Orange</strong>
          <span>Construction</span>
        </div>
      </div>
      <div className="sign-card">
        <GuideSign size={70} />
        <div className="sign-info">
          <strong style={{ color: '#00cc66' }}>Green</strong>
          <span>Guide / Direction</span>
        </div>
      </div>
      <div className="sign-card">
        <ServiceSign size={70} />
        <div className="sign-info">
          <strong style={{ color: '#4488ff' }}>Blue</strong>
          <span>Services</span>
        </div>
      </div>
      <div className="sign-card">
        <RecreationSign size={70} />
        <div className="sign-info">
          <strong style={{ color: '#b87333' }}>Brown</strong>
          <span>Recreation</span>
        </div>
      </div>
      <div className="sign-card">
        <SpeedLimitSign speed={55} size={70} />
        <div className="sign-info">
          <strong style={{ color: '#ddd' }}>White</strong>
          <span>Regulatory</span>
        </div>
      </div>
      <div className="sign-card">
        <PedestrianSign size={70} />
        <div className="sign-info">
          <strong style={{ color: '#c8e632' }}>Fl. Yellow-Green</strong>
          <span>Ped / Bike / School</span>
        </div>
      </div>
    </div>
  );
}

export function SpeedLimitGallery() {
  return (
    <div className="sign-gallery speed-gallery">
      <div className="sign-card">
        <SpeedLimitSign speed={25} size={80} />
        <div className="sign-info">
          <span>Residential &<br/>Business areas</span>
        </div>
      </div>
      <div className="sign-card">
        <SpeedLimitSign speed={35} size={80} />
        <div className="sign-info">
          <span>Unpaved roads</span>
        </div>
      </div>
      <div className="sign-card">
        <SpeedLimitSign speed={55} size={80} />
        <div className="sign-info">
          <span>Other roads<br/>(default)</span>
        </div>
      </div>
      <div className="sign-card">
        <SpeedLimitSign speed={70} size={80} />
        <div className="sign-info">
          <span>Interstates<br/>(where posted)</span>
        </div>
      </div>
    </div>
  );
}

export function DangerSignGallery() {
  return (
    <div className="sign-gallery">
      <div className="sign-card">
        <DoNotEnterSign size={80} />
        <div className="sign-info"><span>Do Not Enter</span></div>
      </div>
      <div className="sign-card">
        <WrongWaySign size={80} />
        <div className="sign-info"><span>Wrong Way</span></div>
      </div>
      <div className="sign-card">
        <OneWaySign size={80} />
        <div className="sign-info"><span>One Way</span></div>
      </div>
      <div className="sign-card">
        <NoUTurnSign size={80} />
        <div className="sign-info"><span>No U-Turn</span></div>
      </div>
      <div className="sign-card">
        <MergeSign size={80} />
        <div className="sign-info"><span>Merge</span></div>
      </div>
    </div>
  );
}
