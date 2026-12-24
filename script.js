/*
  IMPORTANT:
  1) Do not put DVR username/password or RTSP URLs in this public GitHub website.
  2) Replace the placeholder below with the reachable MediaMTX HLS base address.
     Example for same-home-network testing: http://192.168.1.X:8888
     Use the PC's LAN IP, not 127.0.0.1, when opening the site on another device.
  3) GitHub Pages is HTTPS. A plain HTTP HLS stream may be blocked as mixed content.
     For public/remote HTTPS viewing, MediaMTX needs a properly secured HTTPS address.
*/
const HLS_BASE_URL = "http://YOUR-MEDiamtx-PC-IP:8888";

let hlsPlayer = null;

function setState(message, statusMessage) {
  const state = document.getElementById("player-state");
  const headerState = document.getElementById("connection-state");
  const status = document.getElementById("status");
  if (state) state.textContent = message;
  if (headerState) headerState.textContent = message;
  if (status && statusMessage) status.textContent = statusMessage;
}

function playCamera(cameraNumber) {
  const video = document.getElementById("video");
  const title = document.getElementById("camera-title");

  document.querySelectorAll(".camera-button").forEach((button) => {
    button.classList.toggle("active", Number(button.dataset.camera) === cameraNumber);
  });
  title.textContent = `Camera ${cameraNumber}`;

  if (hlsPlayer) {
    hlsPlayer.destroy();
    hlsPlayer = null;
  }
  video.pause();
  video.removeAttribute("src");
  video.load();

  if (HLS_BASE_URL.includes("YOUR-MEDiamtx-PC-IP")) {
    setState("Not configured", "The MediaMTX address has not been entered in script.js yet.");
    return;
  }

  const streamUrl = `${HLS_BASE_URL.replace(/\/$/, "")}/camera${cameraNumber}/index.m3u8`;
  setState("Connecting…", `Connecting to Camera ${cameraNumber}…`);

  if (window.Hls && Hls.isSupported()) {
    hlsPlayer = new Hls();
    hlsPlayer.loadSource(streamUrl);
    hlsPlayer.attachMedia(video);
    hlsPlayer.on(Hls.Events.MANIFEST_PARSED, () => {
      video.play().catch(() => {});
      setState("Connected", `Camera ${cameraNumber} stream loaded.`);
    });
    hlsPlayer.on(Hls.Events.ERROR, (_event, data) => {
      if (data.fatal) {
        setState("Connection failed", "Could not load the stream. Check that MediaMTX is running, the address is correct, and the browser can access it.");
      }
    });
  } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
    video.src = streamUrl;
    video.play().catch(() => {});
    setState("Connecting…", "Trying native HLS playback.");
  } else {
    setState("Unsupported browser", "This browser does not support HLS playback.");
  }
}
