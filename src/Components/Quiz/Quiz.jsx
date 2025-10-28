import React, { useState } from 'react'
import quizData from '../Data'
import QuizCompleteMessage from './QuizCompleteMessage'

const Quiz = () => {
  const [index, setIndex] = useState(0)
  const [question, setQuestion] = useState(quizData[index])
  const [selected, setSelected] = useState(null)
  const [answer, setAnswer] = useState(false)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [error, setError] = useState("")

  const OptioonClick = (option) => {
    if (!answer) {
      setAnswer(true)
      setError("")
      setSelected(option)
      if (option === question.answer) {
        setScore(prev => prev + 1)
      }
    }
  }

  const ManageQues = () => {
    if (!selected) {
      setError("⚠️ Please select an option before proceeding.")
    }
    else if (index < quizData.length - 1) {
      setIndex(index + 1)
      setQuestion(quizData[index + 1])
      setSelected(null)
      setAnswer(false)
    }
    else {
      setShowResult(true)
    }
  }

  return (
    <>
      <div className='w-full h-[100vh] py-4 flex items-center justify-center bg-gradient-to-r from-blue-500 via-gray-800 to-pink-500"'>
        <div className='w-[30rem] h-[auto] py-4 bg-white rounded-xl flex flex-col items-start gap-8'>
          <div className='flex items-center justify-center w-full '>
            <h2 style={{ fontFamily: "Lato, sans-serif" }} className='text-center text-gray-800 text-3xl font-semibold w-full pb-4 border-b-1 border-gray-800'>Quiz App</h2>
          </div>
          {!showResult ? (
            <div className='px-4 w-full'>
              <p className='text-red-500 text-sm py-3'>{error}</p>
              <h3 style={{ fontFamily: "Lato, sans-serif" }} className='text-lg text-gray-900'>{index + 1}: {question.question}</h3>
              <ul className='w-full pt-5 flex flex-col gap-3'>
                {question.options.map((option, indx) => {
                  return <li onClick={() => OptioonClick(option)} key={indx} style={{ fontFamily: "Lato, sans-serif" }} className={`cursor-pointer py-3 text-[16px] w-full rounded-lg px-2 border-1 border-gray-700 text-gray-700 ${selected ? option === question.answer ? 'bg-[#dffff2] text-gray-800 border border-[#00d397]' : option === selected ? 'bg-[#FFEBEB] text-gray-800 border border-red' : "" : ""}`}>{option}</li>
                })}
              </ul>
              <div className='flex flex-col items-center gap-2 pt-4'>
                <button
                  onClick={ManageQues}
                  className='py-3 px-12 bg-gray-800 rounded-4xl capitalize text-white'
                >
                  {index === quizData.length - 1 ? "Finish" : "next"}
                </button>
                <p style={{ fontFamily: "Lato, sans-serif" }} className='text-sm text-gray-500'>{index + 1}/ {quizData.length}</p>
              </div>
            </div>
          ) : (<QuizCompleteMessage quizData={quizData} setIndex={setIndex} setQuestion={setQuestion} setShowResult={setShowResult} setScore={setScore} setSelected={setSelected} setAnswer={setAnswer} score={score} />)}
        </div>
      </div >
    </>
  )
}

export default Quiz