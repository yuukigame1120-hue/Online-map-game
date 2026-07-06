import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

// 自分が動いたときに、地図の中心も自動でプレイヤーの場所に移動させるコンポーネント
function RecenterMap({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.setView(position, 16);
    }
  }, [position, map]);
  return null;
}

export default function App() {
  const [position, setPosition] = useState(null); // [緯度, 経度]
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("お使いのブラウザはGPSに対応していません。");
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setPosition([latitude, longitude]);
      },
      (err) => {
        console.log(`位置情報の取得に失敗しました: ${err.message}`);
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0,
      }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative" }}>
      {/* GPSがまだ取れない間は、仮の場所（東京駅周辺）の地図を表示する */}
      {!position ? (
        <MapContainer center={[35.6812, 139.7671]} zoom={16} style={{ width: "100%", height: "100%" }}>
          <TileLayer
            attribution='&copy; <a href="https://openstreetmap.org">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={[35.6812, 139.7671]}>
            <Popup>GPS信号を探しています。外に出ると現在地に切り替わります。</Popup>
          </Marker>
        </MapContainer>
      ) : (
        // GPSが取れたら現在地の地図を表示
        <MapContainer center={position} zoom={16} style={{ width: "100%", height: "100%" }}>
          <TileLayer
            attribution='&copy; <a href="https://openstreetmap.org">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={position}>
            <Popup>あなたはここにいます（プレイヤー）</Popup>
          </Marker>
          <RecenterMap position={position} />
        </MapContainer>
      )}
    </div>
  );
}
import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

// 自分が動いたときに、地図の中心も自動でプレイヤーの場所に移動させるコンポーネント
function RecenterMap({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.setView(position, 16);
    }
  }, [position, map]);
  return null;
}

export default function App() {
  const [position, setPosition] = useState(null); // [緯度, 経度]
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("お使いのブラウザはGPSに対応していません。");
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setPosition([latitude, longitude]);
      },
      (err) => {
        console.log(`位置情報の取得に失敗しました: ${err.message}`);
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0,
      }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative" }}>
      {/* GPSがまだ取れない間は、仮の場所（東京駅周辺）の地図を表示する */}
      {!position ? (
        <MapContainer center={[35.6812, 139.7671]} zoom={16} style={{ width: "100%", height: "100%" }}>
          <TileLayer
            attribution='&copy; <a href="https://openstreetmap.org">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={[35.6812, 139.7671]}>
            <Popup>GPS信号を探しています。外に出ると現在地に切り替わります。</Popup>
          </Marker>
        </MapContainer>
      ) : (
        // GPSが取れたら現在地の地図を表示
        <MapContainer center={position} zoom={16} style={{ width: "100%", height: "100%" }}>
          <TileLayer
            attribution='&copy; <a href="https://openstreetmap.org">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={position}>
            <Popup>あなたはここにいます（プレイヤー）</Popup>
          </Marker>
          <RecenterMap position={position} />
        </MapContainer>
      )}
    </div>
  );
}
