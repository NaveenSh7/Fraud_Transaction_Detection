import { useNavigate } from "react-router-dom";
import { Shield, Zap, Lock, Github, Linkedin, Mail } from "lucide-react";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-700 via-indigo-800 to-fuchsia-700 relative overflow-hidden text-slate-100">
      {/* Floating blurred circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-violet-500/30 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-20 right-20 w-96 h-96 bg-fuchsia-500/30 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="relative min-h-screen flex flex-col lg:flex-row items-center justify-center p-6 lg:p-10 gap-12">
        {/* Left section */}
        <div className="flex-1 max-w-2xl space-y-8 text-center lg:text-left">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/20">
            <Shield className="w-4 h-4 text-fuchsia-400" />
            <span className="text-sm font-medium text-fuchsia-300">
              AI-Powered Fraud Detection
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl lg:text-7xl font-bold leading-tight text-slate-100">
            Fraud Transaction
            <span className="block bg-gradient-to-r from-fuchsia-400 via-violet-400 to-indigo-400 bg-clip-text text-transparent">
              Detector
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
            Detect fraudulent card transactions instantly using our advanced machine learning model.
            Protect your business with real-time fraud analysis.
          </p>

          {/* Feature cards */}
          <div className="grid  md:grid-cols-3 gap-4 py-4">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-white/20 backdrop-blur-sm border border-white/20 shadow-md hover:scale-105 transition-transform duration-300">
              <Zap className="w-6 h-6 text-fuchsia-400" />
              <div className="text-left">
                <div className="font-semibold text-slate-100">Real-time</div>
                <div className="text-sm text-slate-300">Instant analysis</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-xl bg-white/20 backdrop-blur-sm border border-white/20 shadow-md hover:scale-105 transition-transform duration-300">
              <Shield className="w-6 h-6 text-violet-400" />
              <div className="text-left">
                <div className="font-semibold text-slate-100">Secure</div>
                <div className="text-sm text-slate-300">Enterprise-grade</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-xl bg-white/20 backdrop-blur-sm border border-white/20 shadow-md hover:scale-105 transition-transform duration-300">
              <Lock className="w-6 h-6 text-indigo-400" />
              <div className="text-left">
                <div className="font-semibold text-slate-100">Accurate</div>
                <div className="text-sm text-slate-300">ML-powered</div>
              </div>
            </div>
          </div>

          {/* CTA button */}
          <div className="pt-4 w-full flex justify-center">
            <button
              onClick={() => navigate("/fraud")}
              className="flex items-center justify-center gap-2 bg-fuchsia-500 hover:bg-fuchsia-600 text-white text-lg px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-fuchsia-400/40"
            >
              Detect Now
              <Shield className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Right section - Creator info */}
        <div className="flex-1 max-w-lg w-full">
          <div className="p-8 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/20 text-center shadow-lg">
            <p className="text-lg font-semibold text-slate-100 mb-6">Built by Naveen</p>
            <div className="flex items-center justify-center gap-4">
              <a
                href="https://github.com/NaveenSh7"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-full bg-white/20 border border-white/20 flex items-center justify-center hover:bg-white/30 hover:scale-110 transition-all duration-300 shadow-sm"
              >
                <Github className="w-6 h-6 text-slate-100" />
              </a>
              <a
                href="https://www.linkedin.com/in/naveen-sh-a7594b323/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-full bg-white/20 border border-white/20 flex items-center justify-center hover:bg-white/30 hover:scale-110 transition-all duration-300 shadow-sm"
              >
                <Linkedin className="w-6 h-6 " />
              </a>
              <a
                href="naveensharalayya@gmail.com"
                className="w-14 h-14 rounded-full bg-white/20 border border-white/20 flex items-center justify-center hover:bg-white/30 hover:scale-110 transition-all duration-300 shadow-sm"
              >
                <Mail className="w-6 h-6 " />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Float animation */}
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
          }
          .animate-float {
            animation: float 6s ease-in-out infinite;
          }
        `}
      </style>
    </div>
  );
}

export default Home;
