import React from 'react'

const QuizCompleteMessage = ({ setIndex, setQuestion, setAnswer, setSelected, setShowResult, setScore, quizData, score }) => {
  const passingScore = quizData.length / 3;
  return (
    <div className='w-full text-center flex flex-col items-center justify-center gap-4 py-10'>
      <h3 style={{ fontFamily: "Lato, sans-serif" }} className='text-2xl font-semibold text-gray-800'>
        🎉 Quiz Completed!
      </h3>
      <p style={{ fontFamily: "Lato, sans-serif" }} className='text-lg text-gray-700'>
        You scored <b>{score}</b> out of <b>{quizData.length}</b>
      </p>
      <p className={`${score >= passingScore ? 'text-green-600' : 'text-red-500'} font-sm capitalize`}>
        {score >= passingScore ? 'You are Passed congratulations.' : ' You are Failed'}
      </p>
      <button
        onClick={() => {
          setIndex(0)
          setQuestion(quizData[0])
          setSelected(null)
          setAnswer(false)
          setShowResult(false)
          setScore(0)
        }}
        className='py-3 px-10 bg-gray-800 rounded-4xl text-white'
      >
        Restart Quiz
      </button>
    </div>
  )
}

export default QuizCompleteMessage