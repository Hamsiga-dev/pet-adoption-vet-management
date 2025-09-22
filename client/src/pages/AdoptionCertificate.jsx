import React, { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { v4 as uuidv4 } from "uuid";
import api from "../config/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";


const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString(); // Format date to just show day/month/year
};


export default function AdoptionCertificate() {
  const { requestId } = useParams(); // Get requestId from URL
  const [adoptionRequest, setAdoptionRequest] = useState(null);
  const [certificateId, setCertificateId] = useState(""); // Unique certificate ID
  const certificateRef = useRef();

  useEffect(() => {
    // Fetch the specific request data based on the requestId
    const fetchAdoptionRequest = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await api.get(`/adoptions/${requestId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        // Set the fetched adoption request data
        setAdoptionRequest(response.data);

        // Generate a unique certificate ID
        setCertificateId(uuidv4().toUpperCase());
      } catch (error) {
        console.error("Error fetching adoption request data:", error);
      }
    };

    fetchAdoptionRequest();
  }, [requestId]);

  // If adoptionRequest is not available yet, show a loading message
  if (!adoptionRequest) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="w-16 h-16 border-8 border-t-8 border-transparent border-solid rounded-full animate-spin border-t-green-700"></div>
      </div>
    );
  }



  const handleDownload = () => {
    html2canvas(certificateRef.current, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("landscape", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = (pdfHeight - imgHeight * ratio) / 2;

      pdf.addImage(imgData, "PNG", imgX, imgY, imgWidth * ratio, imgHeight * ratio);
      pdf.save(`Adoption_Certificate_${adoptionRequest.pet.petName}.pdf`);
    });
  };

  return (

    <>
      <Navbar />

      <div className="min-h-screen flex flex-col items-center justify-center bg-green-50 p-4">
        {/* Certificate Container */}
        <div className="mb-8 w-full max-w-6xl">
          <div
            ref={certificateRef}
            className="relative bg-white p-16 w-full text-center border-8 border-green-700 shadow-lg rounded-xl"
          >
            {/* Decorative Corner Elements */}
            <div className="absolute top-0 left-0 w-20 h-20 border-t-8 border-l-8 border-green-700"></div>
            <div className="absolute top-0 right-0 w-20 h-20 border-t-8 border-r-8 border-green-700"></div>
            <div className="absolute bottom-0 left-0 w-20 h-20 border-b-8 border-l-8 border-green-700"></div>
            <div className="absolute bottom-0 right-0 w-20 h-20 border-b-8 border-r-8 border-green-700"></div>

            {/* Header Section */}
            <div className="text-center mb-12">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-green-700 rounded-full flex items-center justify-center text-white text-2xl font-bold mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h1 className="text-5xl font-bold text-green-800 tracking-wide" style={{ fontFamily: "Georgia, serif" }}>
                  OFFICIAL ADOPTION CERTIFICATE
                </h1>
              </div>

              <div className="flex justify-between items-center mt-8">
                <div className="text-left text-gray-700">
                  <div className="text-lg mb-1">
                    Certificate ID: <span className="font-semibold">{certificateId}</span>
                  </div>
                  <div className="text-lg">
                    Pet Name: <span className="font-semibold">{adoptionRequest.pet.petName}</span>
                  </div>
                </div>

                <div className="text-right text-gray-700">
                  <div className="text-lg">
                    Adopter: <span className="font-semibold">{adoptionRequest.adopter.name}</span>
                  </div>
                  <div className="text-lg">
                    Adoption Date: <span className="font-semibold">{formatDate(adoptionRequest.updatedAt)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="text-center mb-16 max-w-4xl mx-auto">
              <div className="text-xl text-gray-800 leading-relaxed" style={{ fontFamily: "Georgia, serif" }}>
                <p className="mb-6">This certifies that</p>
                <div className="text-4xl font-bold text-green-800 my-6 py-4 border-y-2 border-green-200">
                  {adoptionRequest.adopter.name}
                </div>
                <p className="mb-6">has officially adopted</p>
                <div className="text-4xl font-bold text-green-800 my-6 py-4 border-y-2 border-green-200">
                  {adoptionRequest.pet.petName}
                </div>
                <p className="mt-8">who shall receive love, care, and companionship for all their days.</p>
              </div>
            </div>

            {/* Footer Section */}
            <div className="flex justify-between items-end mt-20">
              <div className="text-left">
                <div className="mb-8">
                  <img src="/adoption/adoption-signature.png" alt="Pirathap Signature" className="w-48 h-12" />
                  <div className="w-48 h-px bg-gray-600 mb-2"></div>
                  <div className="text-gray-700 font-semibold">Rescue Supervisor</div>
                  <div className="text-gray-600 text-sm">Pawpal Animal Rescue</div>
                </div>
              </div>

              <div className="text-center">
                <div className="w-52 h-52 mx-auto flex items-center justify-center mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" className="w-full h-full">
                    <circle cx="200" cy="200" r="190" fill="none" stroke="#166534" strokeWidth="10" />
                    <circle cx="200" cy="200" r="160" fill="none" stroke="#166534" strokeWidth="5" />
                    <path id="topArc" d="M 80,200 A 120,120 0 0,1 320,200" fill="none" />
                    <path id="bottomArc" d="M 320,200 A 120,120 0 0,1 80,200" fill="none" />
                    <text fontSize="20" fontWeight="bold" fill="#166534" textAnchor="middle">
                      <textPath href="#topArc" startOffset="50%" dominantBaseline="middle">
                        ★ PAWPAL OFFICIAL SEAL ★
                      </textPath>
                    </text>
                    <text fontSize="20" fontWeight="bold" fill="#166534" textAnchor="middle">
                      <textPath href="#bottomArc" startOffset="50%" dominantBaseline="middle">
                        ★ CERTIFIED ADOPTION ★
                      </textPath>
                    </text>
                    <text x="200" y="200" textAnchor="middle" dominantBaseline="middle" fontSize="42" fontWeight="900" fill="#166534" fontFamily="Arial, sans-serif">
                      PAWPAL
                    </text>
                  </svg>
                </div>
                <div className="text-green-800 font-semibold uppercase tracking-widest">Official Seal</div>
              </div>

              <div className="text-right">
                <div className="mb-8">
                  <div className="w-48 h-px bg-gray-600 mb-2"></div>
                  <div className="text-gray-700 font-semibold">{adoptionRequest.adopter.name}</div>
                  <div className="text-gray-600 text-sm">Adopter</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Download Button */}
        <button
          onClick={handleDownload}
          className="px-8 py-4 bg-green-700 text-white rounded-lg text-lg font-semibold shadow-lg hover:bg-green-800 transition-all duration-300 transform hover:scale-105 flex items-center"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
          </svg>
          Download Certificate
        </button>

        <p className="mt-4 text-green-700 text-sm">
          Save and print this certificate as a keepsake of your special adoption day!
        </p>
      </div>
      <Footer />
    </>
  );
}
