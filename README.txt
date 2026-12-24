DVR LIVE VIEWER — FILE GUIDE

1) GITHUB WEBSITE
Upload ONLY these three files from the github-site folder to the root of your GitHub Pages repository:
- index.html
- style.css
- script.js

2) MEDIAmtx LOCAL CONFIG
The local-mediamtx folder contains mediamtx.yml.
Keep this file on the Windows PC that runs MediaMTX. Do NOT upload it to GitHub because it contains your DVR login in its RTSP source lines.
Replace YOUR_DVR_PASSWORD locally with your DVR admin password and save.

3) IMPORTANT LIMITATION
GitHub Pages hosts only the website files. It does not run MediaMTX or convert the DVR's private RTSP feed into HLS.
MediaMTX must run on a device that can reach 192.168.1.3. If it runs on your Windows PC, that PC must stay on while you view the live feed.
For a GitHub Pages HTTPS website, browsers may block an HTTP HLS stream as mixed content. A secure HTTPS MediaMTX address or a different hosting/network design may be needed. Do not assume the TV browser will play it until tested.

4) MEDIAmtx STARTUP
Extract the official MediaMTX Windows package. Put the local mediamtx.yml beside mediamtx.exe, replacing the sample config. Double-click mediamtx.exe to start it. A console window will appear; keep it open while testing. No commands need to be typed.

5) WEBSITE ADDRESS
In script.js, replace:
http://YOUR-MEDiamtx-PC-IP:8888
with the Windows PC's local IPv4 address and port 8888, for example:
http://192.168.1.10:8888
The example IP is only illustrative; use the actual PC address. Use the PC LAN IP, not localhost, for another device.

DVR details already set in the config:
- DVR IP: 192.168.1.3
- RTSP port: 554
- Camera 1: channel idc=1, ids=1
- Camera 2: channel idc=2, ids=1
- Username: admin
