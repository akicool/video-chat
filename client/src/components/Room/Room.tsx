import { useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";

export const Room = () => {
  const { roomId } = useParams<{ roomId: string }>();
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const pcRef = useRef<RTCPeerConnection | null>(null);
  const socketRef = useRef<WebSocket | null>(null);
  const offererRef = useRef(false);
  const streamRef = useRef<MediaStream | null>(null);
  const readyRef = useRef(false);

  useEffect(() => {
    if (!roomId) return;

    const socket = new WebSocket("ws://localhost:9001");
    socketRef.current = socket;

    // socket.addEventListener("message", (event) => {
    //   const { type, payload } = JSON.parse(event.data);

    //   if (type === "rooms-list") {
    //     setAvailableRooms(payload.rooms);
    //   }
    // });

    const pc = new RTCPeerConnection();
    pcRef.current = pc;

    pc.ontrack = (event) => {
      if (remoteVideoRef.current) {
        remoteVideoRef.current.srcObject = event.streams[0];
      }
    };

    pc.onicecandidate = (event) => {
      if (event.candidate) {
        socket.send(
          JSON.stringify({
            type: "signal",
            room: roomId,
            payload: { candidate: event.candidate },
          })
        );
      }
    };

    navigator?.mediaDevices
      ?.getUserMedia({ video: true, audio: true })
      .then((stream) => {
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = stream;
        }

        streamRef.current = stream;
        readyRef.current = true;

        if (pc.signalingState !== "closed") {
          stream.getTracks().forEach((track) => pc.addTrack(track, stream));
        }
      });

    socket.onopen = () => {
      socket.send(JSON.stringify({ type: "join", room: roomId }));
    };

    socket.onmessage = async (event) => {
      const { type, payload } = JSON.parse(event.data);

      if (type === "joined-users-count") {
        if (payload.self && payload.count === 1) {
          offererRef.current = true;
        }
      }

      if (type === "signal") {
        if (payload.offer) {
          await pc.setRemoteDescription(
            new RTCSessionDescription(payload.offer)
          );
          const answer = await pc.createAnswer();
          await pc.setLocalDescription(answer);
          socket.send(
            JSON.stringify({
              type: "signal",
              room: roomId,
              payload: { answer },
            })
          );
        }

        if (payload.answer) {
          await pc.setRemoteDescription(
            new RTCSessionDescription(payload.answer)
          );
        }

        if (payload.candidate) {
          await pc.addIceCandidate(new RTCIceCandidate(payload.candidate));
        }
      }
    };

    return () => {
      socket.close();
      pc.close();

      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, [roomId]);

  const handleJoin = async () => {
    const pc = pcRef.current;
    const socket = socketRef.current;

    if (offererRef.current && pc && socket && readyRef.current) {
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      socket.send(
        JSON.stringify({ type: "signal", room: roomId, payload: { offer } })
      );
    }
  };

  return (
    <div>
      <h1>Room: {roomId}</h1>
      <video
        ref={localVideoRef}
        autoPlay
        muted
        playsInline
        style={{ width: 300 }}
      />
      <video ref={remoteVideoRef} autoPlay playsInline style={{ width: 300 }} />
      <br />
      <button onClick={handleJoin}>Подключиться</button>
      <br />
      <Link to="/">← Назад к списку комнат</Link>
    </div>
  );
};
