import React, { useEffect, useEffectEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRef } from "react";

const QuizPage = () => {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({}); // {questionId: selectedIndex}
  const [loading, setLoading] = useState(true);
  const[tabSwitches,setTabSwitches]=useState(0);
  const [showWarning, setShowWarning] = useState(false);
  const hasStartedRef = useRef(false);

  useEffect(() => {
    
  setTabSwitches(0);
  setShowWarning(false);
   
  }, [])

   // existing state...
  const [timeLeft, setTimeLeft] = useState(1800); // 30 * 60 seconds

  const formatTime = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, "0")} min ${seconds
      .toString()
      .padStart(2, "0")} sec`;
  };

  

  //finish quiz function
  const finishQuiz = () => {
    let correct = 0;

    questions.forEach((q) => {
      const userAnswer = answers[q.id];
      if (userAnswer === q.correctIndex) {
        correct++;
      }
    });

    const total = questions.length;
    const wrong = total - correct;
    const scorePercent = Math.round((correct / total) * 100);

    // example: you can replace with real timer value
    const timeTaken = formatTime(1800 - timeLeft);
    // send data to ResultPage
    navigate("/result", {
      state: {
        total,
        correct,
        wrong,
        scorePercent,
        timeTaken,
      },
    });
  };


  //tab switching detection
  useEffect(() => {
    const handleTabSwitch = () => {
      //ignore first render
      // if (!hasStartedRef.current) {
      //  // console.log("Tab switched ");
      //   hasStartedRef.current = true;
      //   return;
      // }      
        // Tab switched away - count it
        if(document.hidden){
        setTabSwitches(count => {
          const newCount = count + 1;
         console.log("Current count: ", tabSwitches); 
          // Show warning
          setShowWarning(true);
          setTimeout(() => setShowWarning(false), 10000);
          
        
           
         return newCount;
        });
      }
    };
    
    document.addEventListener("visibilitychange", handleTabSwitch);
   // window.addEventListener("blur", handleTabSwitch);
    
    return () => {
      document.removeEventListener("visibilitychange", handleTabSwitch);
    //  window.removeEventListener("blur", handleTabSwitch);
    };
  }, []);

 // 3tab switch auto submit
  useEffect(() =>{
    if(tabSwitches ==3){
      console.log("finish:",tabSwitches);
      alert("You have switched tabs 3 times. The quiz will be submitted automatically.")
      finishQuiz();
    }
  },[tabSwitches]);

 
  // start timer once when component mounts
  useEffect(() => {
    const timerId = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerId);
          finishQuiz();       // auto‑submit when time ends
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerId); // cleanup on unmount
  }, []);

  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const res = await fetch("http://localhost:8080/api/questions");
        const data = await res.json();
        setQuestions(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    loadQuestions();
  }, []);

  if (loading) return <div className="p-8">Loading...</div>;
  if (questions.length === 0) return <div className="p-8">No questions.</div>;

  const question = questions[currentIndex];
  const selected = answers[question.id];

  const handleOptionClick = (index) => {
    setAnswers({ ...answers, [question.id]: index });
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else{
      finishQuiz();
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSkip = () => {
    // just move ahead without selecting
    handleNext();
  };


  

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
        {/* top bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <span className="font-medium text-sm sm:text-base">
            Online Assessment Portal
          </span>
          <div className="flex items-center gap-4 text-xs sm:text-sm">
            <span className="font-medium">John Doe</span>
            <span className="px-3 py-1 rounded-full bg-slate-100">
              Time Left: {formatTime(timeLeft)}
            </span>
          </div>
{showWarning && (
  <div className="px-4 py-2 bg-red-100 text-red-800 text-sm rounded-full animate-pulse font-bold ml-2">
    ⚠️ TAB SWITCH #{tabSwitches}/3 - Next = AUTO SUBMIT!
  </div>
)}
{tabSwitches > 0 && !showWarning && (
  <div className="px-3 py-1 bg-orange-100 text-orange-800 text-xs rounded-full ml-2">
    Switches: {tabSwitches}/3
  </div>
)}
          
        </div>

        <div className="flex">
          {/* left number panel */}
          <div className="w-20 sm:w-24 bg-slate-50 border-r border-slate-200 p-3 space-y-2">
            {questions.map((q, idx) => (
              <button
                key={q.id}
                onClick={() => setCurrentIndex(idx)}
                className={`w-full h-8 rounded-full text-xs font-medium
                  ${idx === currentIndex ? "bg-blue-600 text-white" : "bg-white text-slate-700 border border-slate-200"}
                `}
              >
                {idx + 1}
              </button>
            ))}
          </div>

          {/* main question area */}
          <div className="flex-1 p-4 sm:p-8">
            <h2 className="text-sm font-semibold text-slate-700 mb-2">MCQ</h2>
            <p className="text-sm sm:text-base text-slate-800 mb-6">
              Question {currentIndex + 1}: {question.questionText}
            </p>

            <div className="space-y-3 mb-10">
              {[question.optionA, question.optionB, question.optionC, question.optionD].map(
                (opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleOptionClick(idx)}
                    className={`w-full flex items-center gap-3 text-left px-3 py-2 rounded-lg border
                      ${
                        selected === idx
                          ? "border-blue-600 bg-blue-50"
                          : "border-slate-200 bg-white"
                      }`}
                  >
                    <span
                      className={`h-4 w-4 rounded-full border flex items-center justify-center
                        ${
                          selected === idx
                            ? "border-blue-600 bg-blue-600"
                            : "border-slate-300"
                        }`}
                    />
                    <span className="text-sm text-slate-800">
                      {String.fromCharCode(65 + idx)}) {opt}
                    </span>
                  </button>
                )
              )}
            </div>

            {/* bottom buttons */}
            <div className="flex gap-3">
              <button
                onClick={handleBack}
                disabled={currentIndex === 0}
                className="flex-1 py-2 rounded-full bg-slate-200 text-sm font-medium text-slate-700 disabled:opacity-50"
              >
                Back
              </button>
              <button
                onClick={handleSkip}
                className="flex-1 py-2 rounded-full bg-slate-100 text-sm font-medium text-slate-700"
              >
                Skip
              </button>
              <button
                onClick={handleNext}
                // disabled={currentIndex === questions.length - 1}
                className="flex-1 py-2 rounded-full bg-blue-600 text-sm font-medium text-white disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizPage