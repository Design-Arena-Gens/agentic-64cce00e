'use client'

import { useState } from 'react'
import styles from './page.module.css'

interface Agent {
  id: string
  name: string
  status: 'idle' | 'active' | 'completed' | 'error'
  task: string
  result?: string
  logs: string[]
}

export default function Home() {
  const [agents, setAgents] = useState<Agent[]>([])
  const [taskInput, setTaskInput] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)

  const simulateAgentExecution = async (agent: Agent): Promise<Agent> => {
    const updatedAgent: Agent = { ...agent, status: 'active', logs: [...agent.logs, 'Agent started...'] }

    await new Promise(resolve => setTimeout(resolve, 1000))
    updatedAgent.logs.push('Processing task...')

    await new Promise(resolve => setTimeout(resolve, 1500))
    updatedAgent.logs.push('Analyzing input...')

    await new Promise(resolve => setTimeout(resolve, 1000))
    updatedAgent.logs.push('Generating response...')

    await new Promise(resolve => setTimeout(resolve, 1500))

    const responses = [
      'Task completed successfully. Generated comprehensive analysis.',
      'Executed workflow and produced optimal results.',
      'Processed request and delivered actionable insights.',
      'Successfully orchestrated multi-step operation.',
      'Completed task with enhanced efficiency parameters.'
    ]

    updatedAgent.result = responses[Math.floor(Math.random() * responses.length)]
    updatedAgent.logs.push('Task completed!')
    updatedAgent.status = 'completed'

    return updatedAgent
  }

  const callAgent = async () => {
    if (!taskInput.trim()) return

    setIsProcessing(true)

    const newAgent: Agent = {
      id: Date.now().toString(),
      name: `Agent-${agents.length + 1}`,
      status: 'idle',
      task: taskInput,
      logs: []
    }

    setAgents(prev => [...prev, newAgent])
    setTaskInput('')

    const index = agents.length

    const completedAgent = await simulateAgentExecution(newAgent)

    setAgents(prev => {
      const updated = [...prev]
      updated[index] = completedAgent
      return updated
    })

    setIsProcessing(false)
  }

  const callMultipleAgents = async () => {
    if (!taskInput.trim()) return

    setIsProcessing(true)

    const tasks = [
      `Research: ${taskInput}`,
      `Analysis: ${taskInput}`,
      `Execution: ${taskInput}`
    ]

    const newAgents: Agent[] = tasks.map((task, i) => ({
      id: `${Date.now()}-${i}`,
      name: `Agent-${agents.length + i + 1}`,
      status: 'idle' as const,
      task,
      logs: []
    }))

    setAgents(prev => [...prev, ...newAgents])
    setTaskInput('')

    const startIndex = agents.length

    const promises = newAgents.map(async (agent, i) => {
      const completed = await simulateAgentExecution(agent)
      setAgents(prev => {
        const updated = [...prev]
        updated[startIndex + i] = completed
        return updated
      })
    })

    await Promise.all(promises)
    setIsProcessing(false)
  }

  const clearAgents = () => {
    setAgents([])
  }

  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <h1 className={styles.title}>Agent Calling System</h1>
        <p className={styles.description}>
          Orchestrate AI agents to handle complex tasks
        </p>

        <div className={styles.inputSection}>
          <input
            type="text"
            className={styles.input}
            placeholder="Enter task for agent(s)..."
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && callAgent()}
            disabled={isProcessing}
          />
          <div className={styles.buttonGroup}>
            <button
              className={styles.button}
              onClick={callAgent}
              disabled={isProcessing || !taskInput.trim()}
            >
              Call Single Agent
            </button>
            <button
              className={`${styles.button} ${styles.buttonSecondary}`}
              onClick={callMultipleAgents}
              disabled={isProcessing || !taskInput.trim()}
            >
              Call Multiple Agents
            </button>
            {agents.length > 0 && (
              <button
                className={`${styles.button} ${styles.buttonDanger}`}
                onClick={clearAgents}
                disabled={isProcessing}
              >
                Clear All
              </button>
            )}
          </div>
        </div>

        <div className={styles.agentsContainer}>
          {agents.length === 0 ? (
            <div className={styles.emptyState}>
              <p>No agents running. Enter a task above to get started.</p>
            </div>
          ) : (
            agents.map((agent) => (
              <div key={agent.id} className={styles.agentCard}>
                <div className={styles.agentHeader}>
                  <h3>{agent.name}</h3>
                  <span className={`${styles.status} ${styles[agent.status]}`}>
                    {agent.status}
                  </span>
                </div>
                <div className={styles.agentTask}>
                  <strong>Task:</strong> {agent.task}
                </div>
                {agent.logs.length > 0 && (
                  <div className={styles.agentLogs}>
                    <strong>Logs:</strong>
                    {agent.logs.map((log, i) => (
                      <div key={i} className={styles.logEntry}>• {log}</div>
                    ))}
                  </div>
                )}
                {agent.result && (
                  <div className={styles.agentResult}>
                    <strong>Result:</strong> {agent.result}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  )
}
