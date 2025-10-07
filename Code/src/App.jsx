import React, { useState } from 'react'
import Questionnaire from './components/Questionnaire'
import Result from './components/Result'
import './App.css'

function App() {
  const [currentStep, setCurrentStep] = useState('questionnaire')
  const [testResult, setTestResult] = useState(null)

  const handleTestComplete = (result) => {
    setTestResult(result)
    setCurrentStep('result')
  }

  const handleRestart = () => {
    setTestResult(null)
    setCurrentStep('questionnaire')
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>MyGift - 性格测试问卷系统</h1>
      </header>
      
      <main className="app-main">
        {currentStep === 'questionnaire' && (
          <Questionnaire onComplete={handleTestComplete} />
        )}
        {currentStep === 'result' && (
          <Result result={testResult} onRestart={handleRestart} />
        )}
      </main>
    </div>
  )
}

export default App
