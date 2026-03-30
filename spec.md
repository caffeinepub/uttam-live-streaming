# Nepal Cricket Game

## Overview
An interactive cricket game web application where users play as Nepal's cricket team against a computer-generated opponent.

## Core Features

### Welcome Screen
- Display welcome message: "🇳🇵 Welcome to Nepal Cricket Game 🇳🇵"
- Start game button to begin gameplay

### Gameplay Interface
- **Bowling System**: Single "Bowl" button for each ball
- **Over Structure**: 6 balls per over (complete innings)
- **Ball Outcomes**: Each ball randomly results in:
  - Runs: 0, 1, 2, 3, 4, 6
  - Wicket: "W" (out)

### Live Game Display
- **Score Tracking**: Display Nepal's current total score
- **Ball Counter**: Show current ball number (1-6)
- **Live Commentary**: Display result of each ball with emojis
  - Run scoring with appropriate emojis
  - Wicket celebrations with emojis

### Visual Effects
- Simple animations for:
  - Flashing effect when runs are scored
  - Special animation for wickets/outs
  - Score updates with visual feedback

### Match Results
- After Nepal's 6-ball innings completion:
  - Generate random opponent score (5-36 runs)
  - Compare scores and display result:
    - "Nepal Wins" (if Nepal scores higher)
    - "Nepal Loses" (if opponent scores higher)  
    - "Match Draw" (if scores are equal)

### Game Flow
1. Welcome screen with game start
2. 6-ball innings with live scoring
3. Final score calculation
4. Match result display
5. Option to play again

## Technical Requirements
- All game state managed in frontend
- No backend data persistence required
- Random number generation for ball outcomes and opponent scores
- Responsive design for mobile and desktop
