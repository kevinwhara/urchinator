

// import { useEffect } from "react";
import Image from "next/image";
import logoSphere from "@/images/logo.svg";
import profilePicture from "@/images/PP.png";
import React from "react";
import SplineView from "@/components/spline";

export default function Home() {
  // useEffect(() => {
  //   // koneksi WebSocket untuk video stream
  //   const imgElement = document.getElementById("videoStream");
  //   const videoSocket = new WebSocket("ws://localhost:8765");

  //   videoSocket.onmessage = (event) => {
  //     imgElement.src = "data:image/jpeg;base64," + event.data;
  //   };

  //   videoSocket.onclose = () => {
  //     console.log("WebSocket video disconnected");
  //   };

  //   // koneksi WebSocket untuk kontrol (arah robot)
  //   const controlSocket = new WebSocket("ws://localhost:8766");

  //   controlSocket.onopen = () => {
  //     console.log("Control WebSocket connected");
  //   };

  //   controlSocket.onclose = () => {
  //     console.log("Control WebSocket disconnected");
  //   };

  //   // deteksi tombol keyboard
  //   const handleKeyDown = (event) => {
  //     const key = event.key.toLowerCase();
  //     const validKeys = ["w", "a", "s", "d", "q", "e", "k", "l", " "];
  //     if (validKeys.includes(key) && controlSocket.readyState === WebSocket.OPEN) {
  //       controlSocket.send(key === " " ? "X" : key.toUpperCase());
  //       console.log("Sent command:", key.toUpperCase());
  //     }
  //   };

  //   window.addEventListener("keydown", handleKeyDown);

  //   return () => {
  //     window.removeEventListener("keydown", handleKeyDown);
  //     videoSocket.close();
  //     controlSocket.close();
  //   };
  // }, []);

  return (
    <>
      {/* NAVBAR */}
      <nav className="flex flex-row justify-between items-center px-32 border-b">
        <Image src={logoSphere} alt="SphereLogo" className="size-32" />
        <h1 className="text-xl">
          URCHI<span className="font-bold">NATOR</span> FOR OUR FUTURE
        </h1>
        <div className="flex flex-row items-center gap-3">
          <Image src={profilePicture} alt="User" className="size-10" />
          <h1 className="font-medium">Kevinwhara</h1>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main className="flex flex-col px-32 py-14 gap-20">
        <section className="flex flex-row justify-between gap-20">
          {/* STREAM VIDEO */}
          <div className="p-5 border rounded-xl min-w-[704px] min-h-[451px] flex items-center justify-center bg-black">
          <div className="spinner-border animate-spin inline-block w-16 h-16 border-4 border-t-4 border-blue-500 rounded-full"></div>
            {/* <img
              id="videoStream"
              alt="Live Stream"
              className="rounded-lg max-w-full max-h-full object-contain"
            /> */}
          </div>

          {/* DIRECTION */}
          <SplineView/>
        </section>

        {/* SENSOR SECTION */}
        <section className="flex flex-row items-center justify-around border rounded-xl ">
          <div className="flex flex-row items-center justify-center border-r p-10 px-32 gap-48">
            <div className="flex flex-col gap-13 items-center">
              <h1 className="text-2xl font-bold">100 kwh</h1>
              <h1>Power Consume</h1>
            </div>
            <div className="flex flex-col gap-5 items-center">
              <div className="flex flex-col items-center">
                <h1 className="text-2xl font-bold">100%</h1>
                <h1 className="text-2xl font-normal">Good</h1>
              </div>
              <h1>Condition</h1>
            </div>
          </div>
          <div className="flex flex-row p-10 gap-14 items-start ">
            <div className="flex flex-col gap-5">
              <h1>Air Pressure</h1>
              <h1>Depth</h1>
            </div>
            <div className="flex flex-col gap-5 items-center font-bold">
              <h1>50 psi</h1>
              <h1>10 m</h1>
            </div>
            <div className="flex flex-col gap-5">
              <h1>Temperature</h1>
            </div>
            <div className="flex flex-col gap-5 items-center font-bold">
              <h1>30ºc</h1>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
