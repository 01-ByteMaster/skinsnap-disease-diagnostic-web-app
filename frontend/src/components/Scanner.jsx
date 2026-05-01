import React, { useState } from 'react';
import { UploadCloud, Camera, Loader2, ImagePlus } from 'lucide-react';
import { api } from '../services/api';
import useAuthStore from '../store/authStore';

export default function Scanner({ onScanComplete }) {
  const [isHovering, setIsHovering] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [preview, setPreview] = useState(null);

  const runAnalysis = async (file, dataUrl) => {
    setIsAnalyzing(true);
    setPreview(dataUrl);
    try {
      const user = useAuthStore.getState().user;
      const patientId = user ? user.id : null;
      
      if (!patientId) {
        throw new Error("No patient ID found. Please log in first.");
      }

      console.log("FRONTEND: Uploading image to API...");
      const uploadResult = await api.uploadScan(file, patientId);
      const scanId = uploadResult.scan.id;
      console.log("FRONTEND: Upload rapid-success. Scan assigned ID:", scanId);
      console.log("FRONTEND: Beginning background status polling...");

      // Polling Loop
      let isComplete = false;
      let finalResult = null;
      
      while (!isComplete) {
        await new Promise(resolve => setTimeout(resolve, 2000)); // poll every 2 seconds
        console.log(`FRONTEND: Polling status for ${scanId}...`);
        
        try {
          const statusResult = await api.pollScanStatus(scanId);
          console.log(`FRONTEND: Status = ${statusResult.status}`);
          
          if (statusResult.status === 'Completed') {
             isComplete = true;
             finalResult = statusResult;
          } else if (statusResult.status === 'Failed') {
             throw new Error(statusResult.error_message || "Background ML task failed.");
          }
        } catch (pollErr) {
           // On poll error (like network jitter), we log and try again in the next loop.
           if (pollErr.message !== "Background ML task failed.") {
             console.warn("Polling network issue, retrying...", pollErr);
           } else {
             throw pollErr; // Actual backend failure thrown
           }
        }
      }

      console.log("FRONTEND: ML Task completed successfully.");
      setIsAnalyzing(false);
      onScanComplete({ imageSrc: dataUrl, analysis: finalResult.ai_result, scan: finalResult.scan, patientDetails: finalResult.patient_details });
      
    } catch (err) {
      console.error("FRONTEND Main Error:", err);
      alert("Error analyzing scan: " + err.message);
      setIsAnalyzing(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsHovering(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      const reader = new FileReader();
      reader.onload = (event) => runAnalysis(file, event.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsHovering(true);
  };

  const handleDragLeave = () => {
    setIsHovering(false);
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => runAnalysis(file, event.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleCameraClick = async () => {
    setIsAnalyzing(true);
    const dummyImage = 'https://images.unsplash.com/photo-1599839619722-39751411ea63?auto=format&fit=crop&q=80&w=400&h=400';
    setPreview(dummyImage);
    try {
      const response = await fetch(dummyImage);
      const blob = await response.blob();
      const file = new File([blob], "camera_capture.jpg", { type: "image/jpeg" });
      await runAnalysis(file, dummyImage);
    } catch (err) {
      console.error("Camera dummy fetch failed:", err);
      setIsAnalyzing(false);
    }
  };

  if (isAnalyzing) {
    return (
      <div className="card p-10 flex flex-col items-center justify-center min-h-[400px] text-center">
        <div className="relative mb-8">
          <div className="h-32 w-32 rounded-2xl overflow-hidden border-2 border-primary-200">
            <img src={preview} alt="Scanning" className="h-full w-full object-cover opacity-50" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center bg-white/40">
            <Loader2 size={40} className="text-primary-600 animate-spin" />
          </div>
        </div>
        <h3 className="text-xl font-bold text-secondary-900 mb-2 mt-4 animate-pulse">Analyzing Lesion...</h3>
        <p className="text-sm text-slate-500 max-w-sm">
          Our AI model is assessing morphological patterns across the provided image to generate a risk stratification score.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      {/* Upload Zone */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`card border-2 border-dashed flex flex-col items-center justify-center p-10 min-h-[300px] text-center transition-colors ${
          isHovering ? 'border-primary-500 bg-primary-50' : 'border-slate-300 hover:border-slate-400 bg-white'
        }`}
      >
        <div className="h-16 w-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 mb-6">
          <UploadCloud size={32} />
        </div>
        <h3 className="text-lg font-bold text-secondary-900 mb-1">Drag & Drop Image</h3>
        <p className="text-sm text-slate-500 mb-6">Supports JPG, PNG up to 20MB</p>
        
        <label className="btn-secondary flex items-center gap-2 cursor-pointer">
          <ImagePlus size={18} />
          Browse Files
          <input type="file" className="hidden" accept="image/*" onChange={handleFileInput} />
        </label>
      </div>

      {/* Camera Capture */}
      <div className="card flex flex-col items-center justify-center p-10 min-h-[300px] text-center bg-gradient-to-br from-primary-600 to-medical-dark border-none">
        <div className="h-16 w-16 rounded-full bg-white/20 flex items-center justify-center text-white mb-6 shadow-sm">
          <Camera size={32} />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Live Camera Scan</h3>
        <p className="text-primary-100 mb-8 max-w-[250px] text-sm">
          Instantly capture and analyze a skin condition using your device camera.
        </p>
        
        <button
          onClick={handleCameraClick}
          className="bg-white text-primary-700 hover:bg-primary-50 font-semibold py-3 px-6 rounded-xl transition-colors duration-200 shadow-md flex items-center gap-2"
        >
          <Camera size={20} /> Use Device Camera
        </button>
      </div>
    </div>
  );
}
