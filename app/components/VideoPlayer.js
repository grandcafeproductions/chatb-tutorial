'use client';

import { useEffect, useRef, useState } from 'react';

const markers = [
  { time: 0, label: 'Intro & Opening Business Module' },
  { time: 20, label: 'Adding a Branch & Biometric Device' },
  { time: 77, label: 'Adding a Course Category' },
  { time: 130, label: 'Adding an Offline Course' },
  { time: 176, label: 'Setting Up Fee Structure (Recurring)' },
  { time: 257, label: 'Registering a Student' },
  { time: 328, label: 'Enrolling Student & Payment Reminder Setup' },
  { time: 401, label: 'Viewing Student Profile, Attendance & Payment History' },
  { time: 443, label: 'Recording Payments (Online & Offline)' },
  { time: 504, label: 'Fee Collection Tab Overview' },
];

function formatTime(value) {
  const seconds = Math.max(0, Math.floor(value || 0));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

export default function VideoPlayer() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);
  const [selectedMarker, setSelectedMarker] = useState('');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [chaptersOpen, setChaptersOpen] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const onLoaded = () => setDuration(video.duration || 0);
    const onTime = () => setCurrent(video.currentTime);
    const onEnded = () => setPlaying(false);
    video.addEventListener('loadedmetadata', onLoaded);
    video.addEventListener('timeupdate', onTime);
    video.addEventListener('ended', onEnded);
    return () => { video.removeEventListener('loadedmetadata', onLoaded); video.removeEventListener('timeupdate', onTime); video.removeEventListener('ended', onEnded); };
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => setIsFullscreen(document.fullscreenElement === videoRef.current?.closest('.video-wrap'));
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) { video.play(); setPlaying(true); } else { video.pause(); setPlaying(false); }
  }

  function jumpTo(value) {
    const time = Number(value);
    if (!Number.isNaN(time) && videoRef.current) { videoRef.current.currentTime = time; setCurrent(time); videoRef.current.play(); setPlaying(true); }
    setSelectedMarker('');
    setChaptersOpen(false);
  }

  function toggleFullscreen() {
    const wrapper = videoRef.current?.closest('.video-wrap');
    if (!document.fullscreenElement) wrapper?.requestFullscreen?.(); else document.exitFullscreen?.();
  }

  return <div className="video-wrap">
    <div className="video-stage"><video ref={videoRef} src="https://pub-1060c26db2864a158429b8040b57bc0f.r2.dev/Institution/How%20to%20setup%20institute%20business%20module.mp4" poster="/assets/institution-video-thumbnail.jpg" preload="metadata" playsInline onClick={togglePlay} aria-label="ChatB Institute Business Module setup tutorial" /></div>
    <div className="video-controls">
      <button className="video-play" type="button" onClick={togglePlay} aria-label={playing ? 'Pause video' : 'Play video'}>{playing ? 'Ⅱ' : '▶'}</button>
      <span className="video-time">{formatTime(current)} / {formatTime(duration || 534)}</span>
      <input className="video-progress" type="range" min="0" max={duration || 534} step="1" value={Math.min(current, duration || 534)} onChange={(e) => { if (videoRef.current) videoRef.current.currentTime = Number(e.target.value); setCurrent(Number(e.target.value)); }} aria-label="Video progress" />
      <select className="marker-select" value={selectedMarker} onChange={(e) => jumpTo(e.target.value)} aria-label="Jump to a marked timestamp"><option value="">Jump to chapter</option>{markers.map((marker) => <option key={marker.time} value={marker.time}>{formatTime(marker.time)} — {marker.label}</option>)}</select>
      <button type="button" className="video-icon-button" onClick={() => { setMuted(!muted); if (videoRef.current) videoRef.current.muted = !muted; }} aria-label={muted ? 'Unmute video' : 'Mute video'}>{muted ? '🔇' : '🔊'}</button><button type="button" className="video-icon-button video-fullscreen-button" onClick={toggleFullscreen} aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}>{isFullscreen ? 'Exit' : '⛶'}</button>
    </div>
    <aside className={`video-chapters-panel${chaptersOpen ? ' chapters-open' : ''}`} aria-label="Video chapters">
      <div className="chapters-heading"><h3>Select chapter</h3><button className="chapters-close" type="button" onClick={() => setChaptersOpen(false)} aria-label="Close chapters">×</button></div>
      <div className="marker-list">{markers.map((marker) => <button key={marker.time} type="button" className={current >= marker.time && current < (markers[markers.indexOf(marker) + 1]?.time || Infinity) ? 'marker active-marker' : 'marker'} onClick={() => jumpTo(marker.time)}><span>{formatTime(marker.time)}</span><span>{marker.label}</span></button>)}</div>
    </aside>
    <button className="chapters-backdrop" type="button" onClick={() => setChaptersOpen(false)} aria-label="Close chapters" />
    <footer className="mobile-chapters-footer"><button type="button" onClick={() => setChaptersOpen(true)}>View Chapters <span>⌃</span></button></footer>
  </div>;
}
