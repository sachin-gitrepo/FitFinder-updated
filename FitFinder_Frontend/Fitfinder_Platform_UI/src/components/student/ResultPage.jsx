
import { useLocation, useNavigate } from "react-router-dom";

const ResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const data = location.state || {
    total: 0,
    correct: 0,
    wrong: 0,
    scorePercent: 0,
    timeTaken: "0 sec",
  };

  const { total, correct, wrong, scorePercent, timeTaken } = data;

  const completion = scorePercent; // reuse for progress bar

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl border border-slate-200 p-6 sm:p-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl sm:text-2xl font-semibold text-slate-900">
            MCQ Result Dashboard
          </h1>
          <div className="text-sm font-semibold text-blue-600">FitFinder</div>
        </div>

        <p className="text-xs sm:text-sm text-slate-500 mb-6">
          Performance Overview
        </p>

        {/* Top stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mb-6">
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4">
            <p className="text-xs text-slate-500 mb-1">Total Questions</p>
            <p className="text-2xl font-semibold text-slate-900">{total}</p>
          </div>

          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4">
            <p className="text-xs text-slate-500 mb-1">Correct</p>
            <p className="text-2xl font-semibold text-emerald-600">{correct}</p>
          </div>

          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4">
            <p className="text-xs text-slate-500 mb-1">Wrong</p>
            <p className="text-2xl font-semibold text-rose-600">{wrong}</p>
          </div>

          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4">
            <p className="text-xs text-slate-500 mb-1">Score</p>
            <p className="text-2xl font-semibold text-slate-900">
              {scorePercent}%
            </p>
            <p className="text-[11px] text-slate-500 mt-2">
              Time Taken: {timeTaken}
            </p>
          </div>
        </div>

        {/* Progress + small chart placeholder */}
        <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 flex flex-col sm:flex-row gap-6 items-center">
          {/* simple circular indicator */}
          <div className="flex flex-col items-center">
            <div className="relative h-24 w-24 rounded-full bg-slate-200">
              <div
                className="absolute inset-1 rounded-full flex items-center justify-center bg-white"
              >
                <span className="text-lg font-semibold text-slate-900">
                  {scorePercent}%
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-2">Overall Score</p>
          </div>

          {/* linear progress */}
          <div className="flex-1 w-full">
            <p className="text-sm font-medium text-slate-800 mb-2">
              {completion}% Complete
            </p>
            <div className="h-2.5 w-full bg-slate-200 rounded-full overflow-hidden mb-2">
              <div
                className="h-full bg-emerald-500"
                style={{ width: `${completion}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>0%</span>
              <span>25%</span>
              <span>50%</span>
              <span>75%</span>
              <span>100%</span>
            </div>
          </div>

          {/* tiny bar chart imitation */}
          <div className="flex items-end gap-1 h-20">
            <div className="w-3 rounded-full bg-slate-200 h-6" />
            <div className="w-3 rounded-full bg-emerald-500 h-10" />
            <div className="w-3 rounded-full bg-emerald-400 h-14" />
            <div className="w-3 rounded-full bg-emerald-300 h-16" />
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={() => navigate("/")}
            className="px-6 py-2.5 rounded-full bg-blue-600 text-white text-sm font-medium hover:bg-blue-700"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultPage;