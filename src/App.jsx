import { useState } from "react"
import { QRCodeCanvas } from "qrcode.react"

const App = () => {
  const [text, setText] = useState("")

  const downloadQR = () => {
    const canvas = document.getElementById("qr-code")
    if (!canvas) return

    canvas.toBlob((blob) => {
      if (!blob) return

      const url = URL.createObjectURL(blob)

      const link = document.createElement("a")
      link.href = url
      link.download = "my-qrcode.png"

      link.click()

      setTimeout(() => {
        URL.revokeObjectURL(url)
      }, 1000)

    }, "image/png")
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 flex items-center justify-center p-3">

      <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl p-5">

        {/* Header */}
        <div className="text-center mb-5">

          <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mx-auto mb-3">
            <span className="text-2xl">▦</span>
          </div>

          <h1 className="text-2xl font-bold text-slate-900">
            QR Code Generator
          </h1>

          <p className="text-slate-500 text-sm mt-1">
            Generate QR codes instantly
          </p>

        </div>

        {/* Input */}
        <div className="mb-4">

          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Enter your text or URL
          </label>

          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="https://example.com"
            className="w-full px-4 py-3 text-sm border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          />

        </div>

        {/* QR Code */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col items-center justify-center min-h-52">

          {text ? (
            <>
              <QRCodeCanvas
                id="qr-code"
                value={text}
                size={300}
                level="H"
                includeMargin={true}
              />

              <p className="text-xs text-slate-500 mt-2">
                Your QR code is ready!
              </p>
            </>
          ) : (
            <>
              <div className="text-4xl text-slate-300 mb-2">
                ▦
              </div>

              <p className="text-slate-400 text-xs">
                Your QR code will appear here
              </p>
            </>
          )}

        </div>

        {/* Download */}
        <button
          onClick={downloadQR}
          disabled={!text}
          className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition duration-200 cursor-pointer"
        >
          ↓ Download QR Code
        </button>
        <button

          className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition duration-200 cursor-pointer"
          onClick={() => setText("")}
        >
          Clear
        </button>
        {/* Footer */}
        <p className="text-center text-xs text-slate-400 mt-4">
          Simple • Fast • Secure
        </p>

      </div>

    </div>
  )
}

export default App