MECCHA CHAMELEON - Mobile Port + Cloud Integrations

This repository is a starter scaffold to port the PC game "MECCHA CHAMELEON" to mobile (Android + iOS) with cloud server support. It includes:

- client/unity: Example Unity C# scripts for touch controls and network client integrations (WebSocket, Photon, PlayFab, Firebase).
- client/mobile-launcher: A lightweight instant-start launcher that boots into a playable on-screen game loop as soon as the app opens.
- server/node: A minimal Node.js WebSocket server (express + ws) with Dockerfile for cloud deployment and a fast launcher server.
- docs/INTEGRATIONS.md: Step-by-step instructions for integrating Photon, PlayFab, and Firebase, and uploading mobile builds.

Next steps:
- Provide original game source or confirm engine (Unity recommended).
- Provide cloud provider preference (AWS/GCP/Azure/DigitalOcean) or choose managed services (PlayFab, Photon Cloud, Firebase).
- Provide PlayFab/Photon/Firebase project IDs or create them in your accounts.
