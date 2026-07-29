Integration notes: Photon, PlayFab, Firebase, WebSocket

Photon (PUN)
- Use Photon PUN2 for Unity to handle real-time multiplayer via Photon Cloud.
- Import PUN2 from the Asset Store or Package Manager, create a Photon App ID at https://www.photonengine.com/, then configure `PhotonServerSettings` in Unity.
- Use Photon for authoritative room/matchmaking or low-latency state sync.

PlayFab
- Use PlayFab for player accounts, leaderboards, and cloud script.
- Create a title at https://playfab.com/ and note the Title ID.
- Install PlayFab SDK for Unity; call `LoginWithCustomID` or `LoginWithAndroidDeviceID/iOS` to authenticate players. Use PlayFab Cloud Script or PlayFab Party for dedicated server features.

Firebase
- Use Firebase for analytics, remote config, and datastore (Firestore/Realtime DB).
- Create a Firebase project, download `GoogleService-Info.plist` (iOS) and `google-services.json` (Android), and import Firebase Unity SDK.

WebSocket / Custom Server
- The `server/node` folder contains a minimal WebSocket server (express + ws). It can run in a Docker container and be deployed to any cloud VM or container service.
- Use the WebSocket server for custom authoritative logic, replays, or game state when you prefer to run your own servers instead of Photon.

Uploading Android & iOS builds
- Android: Build APK/AAB in Unity, sign with keystore, and upload to Google Play Console.
- iOS: Build Xcode project from Unity, open on macOS, sign, and upload via Xcode or Transporter to App Store Connect.

Cloud compute
- For real-time dedicated servers, consider using managed instances (AWS EC2, GCP Compute, Azure VM) or container services (AWS ECS/Fargate, GCP Cloud Run, Azure Container Instances).
- For scaling matchmaking and simple realtime, Photon Cloud + PlayFab + Firebase (for persistence) is a robust combination.

Security
- Never commit API keys or secret files. Use environment variables, server-side vaults or secret management.

Next steps
- Provide game source or confirm Unity usage.
- Create Photon/PlayFab/Firebase projects and share non-secret IDs to wire into the client and server.
