#!/bin/bash
# Autonomous gym app builder
# Run inside the gym-tracker folder

echo "Starting autonomous build agent..."
mkdir -p agent_logs

while true; do
  TIMESTAMP=$(date +%Y%m%d_%H%M%S)
  LOGFILE="agent_logs/session_${TIMESTAMP}.log"
  
  echo "=== New session: $TIMESTAMP ===" | tee -a agent_logs/master.log
  
  # Run Claude with the agent prompt, no permission pausing
  claude --dangerously-skip-permissions \
    -p "$(cat AGENT_PROMPT.md)" \
    --model claude-opus-4-6 \
    2>&1 | tee "$LOGFILE"
  
  echo "Session ended. Checking if work remains..."
  
  # Stop if all todos are checked off
  if ! grep -q "\- \[ \]" CHANGELOG.md; then
    echo "All tasks complete! App is built."
    break
  fi
  
  echo "More work to do. Starting next session in 5 seconds..."
  sleep 5
done
