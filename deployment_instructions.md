# Deployment Instructions for LINGUA GLOVE

## Prerequisites
1. **Node.js** (v18+) - Required for the Frontend React dev environment.
2. **Python** (v3.10+) - Required for the Backend Flask server.
3. **Hardware** - ESP32 or similar with Wi-Fi module connecting to the backend WebSocket port.

## 1. Setting up the Backend
Open a terminal in the `backend` directory.

1. Create a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
2. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run the Flask WebSockets server:
   ```bash
   python app.py
   ```
   *The server will run on `http://127.0.0.1:5000`*

## 2. Setting up the Frontend
Open another terminal in the `frontend` directory.

1. You **MUST** have Node.js installed to run npm commands. Download it from `https://nodejs.org` if you haven't already.
2. Install JS dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open the displayed Local URL (typically `http://localhost:5173`) in your browser.

## 3. Hardware Integration (ESP32)
Your ESP32 C++ code should:
1. Connect to the local Wi-Fi.
2. Utilize a WebSocket client library.
3. Connect to ws://YOUR_PC_IP:5000
4. Emit JSON Payloads indicating the IMU/Flex sensor values using the `'sensor_data'` event.

## Additional Setup
- To train new gesture datasets manually, run `python train_model.py` which will produce `gesture_model.tflite` to be plugged into `app.py`.
