# Stellar Nexus: 3D Galaxy Simulator

Stellar Nexus is an interactive 3D galaxy simulation built with [Three.js](https://threejs.org/) and WebGL. It allows users to explore a visually stunning galaxy with dynamic celestial bodies and manipulate the flow of time to observe the movements and interactions of the stars. The application includes real-time shader effects and user-friendly controls for a truly immersive experience.

## Features

- **3D Galaxy Simulation:** A procedurally generated galaxy with glowing celestial bodies, designed for a mesmerizing visual experience.
- **Interactive Camera Controls:** Users can rotate and move the camera freely to explore the galaxy from various perspectives.
- **Time Flow Controls:** Users can adjust the speed of time flow to observe celestial body dynamics in real-time.
- **Futuristic Visual Design:** Dark space-themed background with vibrant, glowing objects to create a visually stunning aesthetic.

## How to Run

1. Clone this repository to your local machine:
   ```bash
   git clone https://github.com/yourusername/stellar-nexus.git
   ```

2. Navigate to the project directory:
   ```bash
   cd stellar-nexus
   ```

3. Open `index.html` in your web browser. You can either:
   - Double-click the `index.html` file to open it in your default browser, OR
   - Use a local development server for enhanced performance (e.g., [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) in VS Code).

4. Interact with the galaxy simulation:
   - Drag with your mouse to rotate and navigate the 3D galaxy.
   - Use the **Time Flow Speed** slider in the UI to adjust the time flow of the simulation.

## Controls

### Camera Controls
- **Rotate Camera:** Click and drag the mouse to rotate the camera around the galaxy. Move horizontally to rotate left or right, and vertically to rotate up or down.
- **Zoom In/Out:** Use the scroll wheel on your mouse to zoom in or out for a closer or broader view.

### Time Flow Controls
- Adjust the speed of the celestial body movements in the galaxy by interacting with the **Time Flow Speed** slider:
  - **Increase Time Speed:** Slide the control to the right to speed up the simulation.
  - **Decrease Time Speed:** Slide the control to the left to slow down the simulation.
  - The current time speed is displayed next to the slider for reference.

## How It Works

1. **Three.js for 3D Rendering:** The simulation uses Three.js to render the 3D galaxy and manage the interactive camera controls.
2. **Procedural Galaxy Generation:** The celestial bodies are procedurally generated and rendered within the scene for a unique and dynamic galaxy.
3. **Real-Time Updates:** A combination of JavaScript and GLSL shaders ensures smooth animations and realistic visual effects for celestial body movement and lighting.
4. **User Interactivity:** HTML range input elements are used for time flow control, and mouse events enable dynamic camera manipulation.

## Key Files

- **index.html:** The main entry point of the application. It initializes the scene, camera, renderer, and UI controls for user interaction.
- **galaxy.js:** Contains the logic for generating and updating the galaxy simulation. Includes code for the movement of celestial bodies and integration with GLSL shaders.
- **README.md:** Provides an overview of the project, instructions for running it, and details about the controls.

## What It Demonstrates

- **Three.js Capabilities:** Showcases the power of Three.js for creating interactive 3D environments.
- **Real-Time WebGL Shaders:** Demonstrates how to use GLSL shaders to achieve stunning visual effects like glowing stars and dynamic lighting.
- **User Interaction:** Highlights intuitive controls for exploring and customizing a 3D environment.
- **Dark Futuristic Aesthetic:** Uses a blend of design principles and technical features to achieve an immersive, space-themed visual identity.

## Requirements

- A modern web browser with WebGL support (e.g., Google Chrome, Mozilla Firefox, Microsoft Edge).

## Acknowledgements

- [Three.js](https://threejs.org/): For the 3D rendering library.
- Inspiration from space simulators and visual effects showcases.

Feel free to contribute to this project by reporting issues or submitting pull requests!