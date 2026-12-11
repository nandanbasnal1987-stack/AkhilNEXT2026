
"use client";

import { useRef, useState, useEffect } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import { usePatientApp } from "@/hooks/usePatientApp";
import "@/styles/patient-app.css";

export default function PatientAppSection() {
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [showVideo, setShowVideo] = useState(false);

  usePatientApp(ref);

  // Play video when popup opens
  useEffect(() => {
    if (showVideo && videoRef.current) {
      videoRef.current.play().catch(() => {
        console.log("Video playback requires user interaction.");
      });
    }
  }, [showVideo]);

  // Close video popup
  const closeVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }

    setShowVideo(false);
  };

  // Escape key to close popup
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeVideo();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      <div className="merged-section" id="section-6" ref={ref}>
        <div className="wrap" id="sec6-wrap">
          <div className="canvas">

            <div className="copy">
              <h1>
                Patient App: Higher Retention, Better Experience
              </h1>

              <p className="mt-3">
                Book appointments, Book video consultations, Book home
                sample collection, View records, Pay bills and Request refunds.
              </p>

              <ul id="sec6-list">
                <li data-go="0" data-hl="appt">
                  Appointment Management
                </li>

                <li data-go="0" data-hl="tele">
                  Video & Chat Consultation
                </li>

                <li data-go="0" data-hl="bell">
                  Review orders and pay for selected services in the app.
                </li>

                <li data-go="sec6-cats" data-hl="">
                  Medical Records at your fingertips
                </li>

                <li data-go="sec6-home" data-hl="home">
                  Invoices, prescriptions, lab reports, vitals & diagnosis in one place.
                </li>

                <li data-go="0" data-hl="bell">
                  Smart Notifications
                </li>
              </ul>
            </div>

            {/* Watch Patient App Demo Button */}
            <button
              className="demo mt-4"
              type="button"
              onClick={() => setShowVideo(true)}
            >
              Watch Patient App Demo

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>

            <div className="artwrap">
              <Image
                src="/images/mobile_app.svg"
                alt="Augastam patient app on a phone"
                fill
                sizes="(max-width: 900px) 100vw, 800px"
                style={{ objectFit: "contain" }}
              />

              <div className="art" id="sec6-art">
                <div className="c1"></div>
                <div className="c2"></div>

                <svg
                  className="hand"
                  id="sec6-hand"
                  viewBox="0 0 800 880"
                >
                  <defs>
                    <linearGradient
                      id="sec6-sk"
                      x1="0"
                      y1="0"
                      x2="1"
                      y2="1"
                    >
                      <stop offset="0" stopColor="#a06a52" />
                      <stop offset="1" stopColor="#5a3527" />
                    </linearGradient>
                  </defs>

                  <path
                    d="M507 330C548 318 566 348 562 392L548 520C562 565 640 640 700 880H470L498 700Z"
                    fill="url(#sec6-sk)"
                  />
                </svg>

                <div className="phone-wrap" id="sec6-pw">
                  <div className="phone" id="sec6-ph">
                    <div className="screen">
                      <div className="status">
                        9:41
                        <i></i>
                      </div>

                      <div className="scroll" id="sec6-sc">
                        <div className="in">

                          <div className="hdr">
                            <span className="av"></span>

                            <b>
                              Good Morning
                              <br />
                              Joule Mahistrow
                            </b>

                            <span className="sos">SOS</span>
                            <span className="bell" id="sec6-bell">🔔</span>
                          </div>

                          <div className="search">
                            <div>
                              🔍 Search for Doctor / Specialty
                            </div>
                            <span className="mic">🎤</span>
                          </div>

                          <div className="h">
                            What are you looking for?
                          </div>

                          <div className="s">
                            Get Instant Consultation with Health Experts
                          </div>

                          <div className="grid">
                            <div className="tile" data-k="appt">
                              <div
                                className="im"
                                style={{
                                  background: "linear-gradient(135deg,#dbe9fb,#a9cdf2)"
                                } as CSSProperties}
                              >
                                🩺
                              </div>
                              Book an Appointment
                            </div>

                            <div className="tile" data-k="tele">
                              <div
                                className="im"
                                style={{
                                  background: "linear-gradient(135deg,#d9f5e4,#8fdcaf)"
                                } as CSSProperties}
                              >
                                👩‍⚕️
                              </div>
                              Tele Consultation
                            </div>

                            <div className="tile">
                              <div
                                className="im"
                                style={{
                                  background: "linear-gradient(135deg,#f3ead8,#e2d2b0)"
                                } as CSSProperties}
                              >
                                🧪
                              </div>
                              Home Sample Collection
                            </div>

                            <div className="tile">
                              <div
                                className="im"
                                style={{
                                  background: "linear-gradient(135deg,#bfe0d6,#2f6f66)"
                                } as CSSProperties}
                              >
                                🩻
                              </div>
                              Scan Appointment
                            </div>

                            <div className="tile">
                              <div
                                className="im"
                                style={{
                                  background: "linear-gradient(135deg,#fbe0e4,#f2a9b4)"
                                } as CSSProperties}
                              >
                                💊
                              </div>
                              Order Medicines
                            </div>
                          </div>

                          <div className="band"></div>

                          <div id="sec6-home">
                            <div
                              className="h"
                              style={{ marginTop: "12px" } as CSSProperties}
                            >
                              Home Healthcare Services
                              <span className="see">See all</span>
                            </div>

                            <div className="s">
                              Book services at home
                            </div>

                            <div className="home">
                              <div>
                                <em>Coming soon</em>
                                <div className="ic">🏥</div>
                                Nursing Care
                              </div>

                              <div>
                                <em>Coming soon</em>
                                <div className="ic">🧑‍🦽</div>
                                Physiotherapy
                              </div>

                              <div>
                                <em>Coming soon</em>
                                <div className="ic">🩻</div>
                                Scan at Home
                              </div>
                            </div>

                            <div className="dots">
                              <i></i>
                              <i></i>
                              <i></i>
                            </div>
                          </div>

                          <div className="band"></div>

                          <div id="sec6-cats">
                            <div
                              className="h"
                              style={{ marginTop: "12px" } as CSSProperties}
                            >
                              Book By Categories
                              <span className="see">See all</span>
                            </div>

                            <div className="s">
                              Consult with Top Specialists
                            </div>

                            <div className="row2">
                              <i
                                style={{
                                  background: "linear-gradient(#f6e3d4,#e6b99a)"
                                } as CSSProperties}
                              ></i>

                              <i
                                style={{
                                  background: "linear-gradient(#f9d3d6,#9ed0f0)"
                                } as CSSProperties}
                              ></i>

                              <i
                                style={{
                                  background: "linear-gradient(#fbdcd9,#f1a6a6)"
                                } as CSSProperties}
                              ></i>
                            </div>
                          </div>

                          <div className="sp"></div>

                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <svg
                  className="thumb"
                  id="sec6-thumb"
                  viewBox="0 0 800 880"
                >
                  <path
                    d="M184 400C150 400 124 430 122 455C118 540 145 610 186 700L190 700Z"
                    fill="url(#sec6-sk)"
                  />
                </svg>

              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Patient App Video Popup */}
      {showVideo && (
        <div
          className="patient-video-modal"
          onClick={closeVideo}
        >
          <button
            type="button"
            className="patient-video-close"
            onClick={closeVideo}
            aria-label="Close video"
          >
            ×
          </button>

          <div
            className="patient-video-container"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              ref={videoRef}
              src="/videos/PatientApp.mp4"
              controls
              autoPlay
              playsInline
              preload="metadata"
            >
              Your browser does not support HTML5 video.
            </video>
          </div>
        </div>
      )}

      {/* Video Popup CSS */}
      <style jsx>{`
        .patient-video-modal {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.9);
          z-index: 99999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .patient-video-container {
          width: 100%;
          max-width: 1100px;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .patient-video-container video {
          width: 100%;
          max-height: 85vh;
          object-fit: contain;
          border-radius: 12px;
          background: #000;
        }

        .patient-video-close {
          position: absolute;
          top: 15px;
          right: 25px;
          color: #fff;
          background: transparent;
          border: none;
          font-size: 42px;
          cursor: pointer;
          z-index: 100000;
          line-height: 1;
        }

        @media (max-width: 600px) {
          .patient-video-modal {
            padding: 12px;
          }

          .patient-video-close {
            top: 10px;
            right: 15px;
          }

          .patient-video-container video {
            max-height: 75vh;
          }
        }
      `}</style>
    </>
  );
}
