import React from 'react';

const stops = [
  { id: 1, name: 'Alexander Nevsky Cathedral', desc: 'One of Sofia\'s most iconic landmarks.', audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, name: 'National Theater', desc: 'A cultural hub in the heart of Sofia.', audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, name: 'Rotunda of St. George', desc: 'Oldest preserved building in Sofia.', audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
  { id: 4, name: 'Vitosha Boulevard', desc: 'Main pedestrian street with shops and cafes.', audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' },
  { id: 5, name: 'Serdika Ruins', desc: 'Ancient Roman ruins in the city center.', audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3' },
];

export default function App() {
  return (
    <div style={{ fontFamily: 'sans-serif', padding: '20px' }}>
      <h1>GuideMe Prototype</h1>
      <p>Explore Sofia with 5 stops and audio guides.</p>
      <ul>
        {stops.map(stop => (
          <li key={stop.id} style={{ margin: '15px 0' }}>
            <h2>{stop.name}</h2>
            <p>{stop.desc}</p>
            <audio controls src={stop.audio}></audio>
          </li>
        ))}
      </ul>
    </div>
  );
}
